import os
import sys
import json
import struct

BACKUP_HEADER_FILENAME = ".asar_header_backup.json"


def extract_asar(asar_path, out_dir):
    with open(asar_path, 'rb') as f:
        magic = struct.unpack('<I', f.read(4))[0]
        if magic != 4:
            raise ValueError(f"Invalid asar magic: {magic}")
        header_size_total = struct.unpack('<I', f.read(4))[0]
        header_size_payload = struct.unpack('<I', f.read(4))[0]
        json_len = struct.unpack('<I', f.read(4))[0]

        json_bytes = f.read(json_len).rstrip(b'\x00')
        header = json.loads(json_bytes.decode('utf-8'))

        # Chromium Pickle aligns payload to 4 bytes: data always starts at 8 + header_size_total
        base_offset = 8 + header_size_total

        os.makedirs(out_dir, exist_ok=True)
        # Preserve original header metadata (such as unpacked files) for repacking
        backup_meta_path = os.path.join(out_dir, BACKUP_HEADER_FILENAME)
        with open(backup_meta_path, 'w', encoding='utf-8') as mf:
            json.dump(header, mf)

        def extract_dir(node, current_path):
            os.makedirs(current_path, exist_ok=True)
            files = node.get('files', {})
            for name, meta in files.items():
                target_path = os.path.join(current_path, name)
                if 'files' in meta:
                    extract_dir(meta, target_path)
                elif meta.get('unpacked', False):
                    # Unpacked files live in app.asar.unpacked; metadata is preserved in BACKUP_HEADER_FILENAME
                    pass
                elif 'size' in meta and 'offset' in meta:
                    offset = int(meta['offset'])
                    size = meta['size']
                    f.seek(base_offset + offset)
                    data = f.read(size)
                    with open(target_path, 'wb') as out_f:
                        out_f.write(data)

        extract_dir(header, out_dir)
    print(f"[asar.py] Extracted {asar_path} to {out_dir}")


def _merge_unpacked_nodes(orig_node, new_node):
    """Preserves 'unpacked': True entries from the original asar header."""
    if not isinstance(orig_node, dict) or 'files' not in orig_node:
        return
    if 'files' not in new_node:
        new_node['files'] = {}
    for name, meta in orig_node['files'].items():
        if 'files' in meta:
            if name not in new_node['files']:
                new_node['files'][name] = {"files": {}}
            _merge_unpacked_nodes(meta, new_node['files'][name])
        elif meta.get('unpacked', False):
            if name not in new_node['files']:
                new_node['files'][name] = meta


def pack_asar(src_dir, out_asar_path):
    files_tree = {"files": {}}
    files_to_pack = []
    current_offset = 0
    out_asar_abs = os.path.abspath(out_asar_path)

    orig_header = None
    backup_meta_path = os.path.join(src_dir, BACKUP_HEADER_FILENAME)
    if os.path.exists(backup_meta_path):
        try:
            with open(backup_meta_path, 'r', encoding='utf-8') as mf:
                orig_header = json.load(mf)
        except Exception:
            orig_header = None

    for root, dirs, files in os.walk(src_dir):
        rel_root = os.path.relpath(root, src_dir)
        parts = [] if rel_root == '.' else rel_root.split(os.sep)

        cur = files_tree
        for part in parts:
            if 'files' not in cur:
                cur['files'] = {}
            if part not in cur['files']:
                cur['files'][part] = {"files": {}}
            cur = cur['files'][part]

        for file in files:
            if file == BACKUP_HEADER_FILENAME:
                continue
            full_path = os.path.join(root, file)
            if os.path.abspath(full_path) == out_asar_abs:
                continue
            size = os.path.getsize(full_path)
            entry = {
                "size": size,
                "offset": str(current_offset)
            }
            cur['files'][file] = entry
            files_to_pack.append(full_path)
            current_offset += size

    if orig_header:
        _merge_unpacked_nodes(orig_header, files_tree)

    json_str = json.dumps(files_tree, separators=(',', ':'))
    json_bytes = json_str.encode('utf-8')
    # CRITICAL: Chromium Pickle stores the unpadded string length in json_len,
    # while padding the payload buffer with trailing null bytes to a 4-byte boundary.
    unpadded_json_len = len(json_bytes)

    pad = (4 - (unpadded_json_len % 4)) % 4
    padded_json_bytes = json_bytes + (b'\x00' * pad)

    padded_json_len = len(padded_json_bytes)
    header_size_payload = padded_json_len + 4
    header_size_total = header_size_payload + 4

    with open(out_asar_path, 'wb') as f:
        f.write(struct.pack('<I', 4))
        f.write(struct.pack('<I', header_size_total))
        f.write(struct.pack('<I', header_size_payload))
        f.write(struct.pack('<I', unpadded_json_len))
        f.write(padded_json_bytes)

        for file_path in files_to_pack:
            with open(file_path, 'rb') as in_f:
                while True:
                    chunk = in_f.read(1024 * 1024)
                    if not chunk:
                        break
                    f.write(chunk)

    print(f"[asar.py] Packed {src_dir} to {out_asar_path}")


if __name__ == '__main__':
    if len(sys.argv) < 4:
        print("Usage: python asar.py extract <asar_path> <out_dir>")
        print("       python asar.py pack <src_dir> <out_asar_path>")
        sys.exit(1)
    cmd = sys.argv[1]
    if cmd == 'extract':
        extract_asar(sys.argv[2], sys.argv[3])
    elif cmd == 'pack':
        pack_asar(sys.argv[2], sys.argv[3])
    else:
        print(f"Unknown command: {cmd}")
        sys.exit(1)
