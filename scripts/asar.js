"use strict";

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const BACKUP_HEADER_FILENAME = ".asar_header_backup.json";
const MAX_HEADER_JSON_BYTES = 20971520;
const INTEGRITY_BLOCK_SIZE = 4194304; // 4 MiB, matches @electron/asar

/**
 * Read and parse the Chromium Pickle header of an ASAR archive.
 */
function readAsarHeader(asarPath) {
  const fd = fs.openSync(asarPath, "r");
  try {
    const stat = fs.fstatSync(fd);
    if (stat.size < 20) {
      throw new Error(`ASAR file too small: ${asarPath}`);
    }
    const prefix = Buffer.alloc(16);
    const bytesRead = fs.readSync(fd, prefix, 0, 16, 0);
    if (bytesRead < 16) {
      throw new Error(`Failed to read ASAR header prefix: ${asarPath}`);
    }
    const magic = prefix.readUInt32LE(0);
    if (magic !== 4) {
      throw new Error(`Invalid ASAR magic: ${magic}`);
    }
    const headerSizeTotal = prefix.readUInt32LE(4);
    const headerSizePayload = prefix.readUInt32LE(8);
    const jsonLen = prefix.readUInt32LE(12);
    if (jsonLen === 0 || jsonLen > MAX_HEADER_JSON_BYTES) {
      throw new Error(`Invalid ASAR jsonLen: ${jsonLen}`);
    }
    const jsonBytes = Buffer.alloc(jsonLen);
    const jsonRead = fs.readSync(fd, jsonBytes, 0, jsonLen, 16);
    if (jsonRead !== jsonLen) {
      throw new Error(`Truncated ASAR JSON header: ${asarPath}`);
    }
    const header = JSON.parse(jsonBytes.toString("utf8"));
    return {
      magic,
      headerSizeTotal,
      headerSizePayload,
      jsonLen,
      jsonBytes,
      header,
      baseOffset: 8 + headerSizeTotal,
    };
  } finally {
    fs.closeSync(fd);
  }
}

/**
 * Validate Chromium Pickle alignment, JSON integrity, and optional unpacked metadata.
 */
function validateAsarHeader(asarPath, { requireUnpacked = false } = {}) {
  try {
    if (!fs.existsSync(asarPath)) {
      return false;
    }
    const { magic, headerSizeTotal, headerSizePayload, jsonLen, jsonBytes } =
      readAsarHeader(asarPath);
    if (magic !== 4 || jsonLen === 0 || jsonLen > MAX_HEADER_JSON_BYTES) {
      return false;
    }
    if (jsonBytes[jsonBytes.length - 1] === 0) {
      return false;
    }
    const pad = (4 - (jsonLen % 4)) % 4;
    if (
      headerSizePayload !== jsonLen + pad + 4 ||
      headerSizeTotal !== headerSizePayload + 4
    ) {
      return false;
    }
    if (requireUnpacked) {
      const jsonStr = jsonBytes.toString("utf8");
      if (!jsonStr.includes('"unpacked":true')) {
        return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Extract all packed entries from an ASAR archive while backing up original metadata.
 */
function extractAsar(asarPath, outDir) {
  const { header, baseOffset } = readAsarHeader(asarPath);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, BACKUP_HEADER_FILENAME),
    JSON.stringify(header),
    "utf8"
  );

  const fd = fs.openSync(asarPath, "r");
  try {
    const extractDir = (node, currentDir) => {
      fs.mkdirSync(currentDir, { recursive: true });
      const files = (node && node.files) || {};
      for (const [name, meta] of Object.entries(files)) {
        const targetPath = path.join(currentDir, name);
        if (meta && meta.files) {
          extractDir(meta, targetPath);
        } else if (meta && meta.unpacked) {
          // Unpacked files stay in app.asar.unpacked and are merged back on pack.
          continue;
        } else if (
          meta &&
          meta.size !== undefined &&
          meta.offset !== undefined
        ) {
          const size = Number(meta.size);
          const offset = Number(meta.offset);
          const buf = Buffer.alloc(size);
          if (size > 0) {
            let totalRead = 0;
            while (totalRead < size) {
              const n = fs.readSync(
                fd,
                buf,
                totalRead,
                size - totalRead,
                baseOffset + offset + totalRead
              );
              if (n <= 0) {
                throw new Error(`Unexpected EOF reading ${targetPath}`);
              }
              totalRead += n;
            }
          }
          fs.writeFileSync(targetPath, buf);
        }
      }
    };
    extractDir(header, outDir);
  } finally {
    fs.closeSync(fd);
  }
  console.log(`[asar.js] Extracted ${asarPath} to ${outDir}`);
}

/**
 * Compute ASAR SHA-256 whole-file and 4 MiB block integrity metadata for a file.
 */
function computeFileIntegrity(filePath) {
  const wholeHash = crypto.createHash("sha256");
  const blocks = [];
  let blockHash = crypto.createHash("sha256");
  let blockBytes = 0;

  const fd = fs.openSync(filePath, "r");
  try {
    const chunkBuf = Buffer.allocUnsafe(65536);
    while (true) {
      const n = fs.readSync(fd, chunkBuf, 0, chunkBuf.length, null);
      if (n <= 0) {
        break;
      }
      let pos = 0;
      while (pos < n) {
        const take = Math.min(n - pos, INTEGRITY_BLOCK_SIZE - blockBytes);
        const slice = chunkBuf.subarray(pos, pos + take);
        wholeHash.update(slice);
        blockHash.update(slice);
        blockBytes += take;
        pos += take;
        if (blockBytes === INTEGRITY_BLOCK_SIZE) {
          blocks.push(blockHash.digest("hex"));
          blockHash = crypto.createHash("sha256");
          blockBytes = 0;
        }
      }
    }
  } finally {
    fs.closeSync(fd);
  }

  if (blockBytes > 0 || blocks.length === 0) {
    blocks.push(blockHash.digest("hex"));
  }

  return {
    algorithm: "SHA256",
    hash: wholeHash.digest("hex"),
    blockSize: INTEGRITY_BLOCK_SIZE,
    blocks,
  };
}

/**
 * Preserve unpacked entries from the original header without overwriting packed files.
 */
function _mergeUnpackedNodes(origNode, newNode) {
  if (!origNode || typeof origNode !== "object" || !origNode.files) {
    return;
  }
  if (!newNode.files) {
    newNode.files = {};
  }
  for (const [name, meta] of Object.entries(origNode.files)) {
    if (meta && meta.files) {
      if (!newNode.files[name]) {
        newNode.files[name] = { files: {} };
      }
      if (newNode.files[name].files) {
        _mergeUnpackedNodes(meta, newNode.files[name]);
      }
    } else if (meta && meta.unpacked) {
      if (!newNode.files[name]) {
        newNode.files[name] = meta;
      }
    }
  }
}

/**
 * Pack a directory into an ASAR archive with Chromium Pickle framing and unpacked preservation.
 */
function packAsar(srcDir, outAsarPath) {
  const outAsarAbs = path.resolve(outAsarPath);
  const backupMetaPath = path.join(srcDir, BACKUP_HEADER_FILENAME);
  let origHeader = null;
  if (fs.existsSync(backupMetaPath)) {
    try {
      origHeader = JSON.parse(fs.readFileSync(backupMetaPath, "utf8"));
    } catch {
      origHeader = null;
    }
  }

  const filesTree = { files: {} };
  const filesToPack = [];
  let currentOffset = 0;

  const walk = (dirPath, targetNode, origNode) => {
    const entries = fs
      .readdirSync(dirPath, { withFileTypes: true })
      .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

    for (const entry of entries) {
      if (entry.name === BACKUP_HEADER_FILENAME) {
        continue;
      }
      const fullPath = path.join(dirPath, entry.name);
      if (path.resolve(fullPath) === outAsarAbs) {
        continue;
      }
      const origChild =
        origNode && origNode.files ? origNode.files[entry.name] : undefined;

      if (entry.isDirectory()) {
        const dirNode = { files: {} };
        targetNode.files[entry.name] = dirNode;
        walk(fullPath, dirNode, origChild);
      } else if (entry.isFile()) {
        const size = fs.statSync(fullPath).size;
        const fileMeta = {
          size,
          offset: String(currentOffset),
          integrity: computeFileIntegrity(fullPath),
        };
        if (origChild && origChild.executable) {
          fileMeta.executable = true;
        }
        targetNode.files[entry.name] = fileMeta;
        filesToPack.push(fullPath);
        currentOffset += size;
      }
    }
  };

  walk(srcDir, filesTree, origHeader);

  if (origHeader) {
    _mergeUnpackedNodes(origHeader, filesTree);
  }

  const jsonBytes = Buffer.from(JSON.stringify(filesTree), "utf8");
  const unpaddedJsonLen = jsonBytes.length;
  const pad = (4 - (unpaddedJsonLen % 4)) % 4;
  const paddedJsonLen = unpaddedJsonLen + pad;
  const headerSizePayload = paddedJsonLen + 4;
  const headerSizeTotal = headerSizePayload + 4;

  const headerBuf = Buffer.alloc(16 + paddedJsonLen, 0);
  headerBuf.writeUInt32LE(4, 0);
  headerBuf.writeUInt32LE(headerSizeTotal, 4);
  headerBuf.writeUInt32LE(headerSizePayload, 8);
  headerBuf.writeUInt32LE(unpaddedJsonLen, 12);
  jsonBytes.copy(headerBuf, 16);

  fs.mkdirSync(path.dirname(outAsarAbs), { recursive: true });
  const outFd = fs.openSync(outAsarAbs, "w");
  try {
    fs.writeSync(outFd, headerBuf, 0, headerBuf.length, null);
    const copyBuf = Buffer.allocUnsafe(1024 * 1024);
    for (const filePath of filesToPack) {
      const inFd = fs.openSync(filePath, "r");
      try {
        while (true) {
          const n = fs.readSync(inFd, copyBuf, 0, copyBuf.length, null);
          if (n <= 0) {
            break;
          }
          fs.writeSync(outFd, copyBuf, 0, n, null);
        }
      } finally {
        fs.closeSync(inFd);
      }
    }
  } finally {
    fs.closeSync(outFd);
  }

  console.log(`[asar.js] Packed ${srcDir} to ${outAsarPath}`);
}

if (require.main === module) {
  const [, , cmd, arg1, arg2] = process.argv;
  if (!cmd || !arg1 || !arg2) {
    console.error("Usage: node scripts/asar.js extract <asar_path> <out_dir>");
    console.error("       node scripts/asar.js pack <src_dir> <out_asar_path>");
    process.exit(1);
  }
  if (cmd === "extract") {
    extractAsar(arg1, arg2);
  } else if (cmd === "pack") {
    packAsar(arg1, arg2);
  } else {
    console.error(`Unknown command: ${cmd}`);
    process.exit(1);
  }
}

module.exports = {
  BACKUP_HEADER_FILENAME,
  readAsarHeader,
  validateAsarHeader,
  extractAsar,
  packAsar,
};
