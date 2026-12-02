const { describe, it } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const REPO_ROOT = path.resolve(__dirname, "..");
const STUDIO_PATH = path.join(REPO_ROOT, "kanagawa-theme", "studio.js");
const PACKAGE_PATH = path.join(REPO_ROOT, "package.json");
const INSTALL_PS1_PATH = path.join(REPO_ROOT, "install.ps1");

const {
  parseRelativeResetMs,
  formatResetCountdown,
  formatResetClock,
  getQuotaTier,
  normalizeModelName,
  extractQuotaFromPayload,
  extractQuotaFromDomText,
  mergeQuotaEntries,
  findMatchingModelQuota,
  selectComposerButtonPair,
  classifyQuotaBucket,
  orderQuotaEntries,
  selectBarQuotaSegments,
  unwrapRpcFrames,
  extractJsonObjectsFromText,
  extractQuotaFromProtoBytes,
} = require(STUDIO_PATH);

describe("Antigravity Composer Quota Usage Mod (v2.5.0)", () => {
  describe("parseRelativeResetMs & formatResetCountdown", () => {
    const NOW = Date.UTC(2026, 10, 30, 12, 0, 0);

    it("should parse ISO 8601 timestamps accurately", () => {
      const iso = "2026-11-30T15:15:00.000Z";
      const parsed = parseRelativeResetMs(iso, NOW);
      assert.strictEqual(parsed, Date.parse(iso));
      assert.strictEqual(formatResetCountdown(parsed, NOW, true), "3h15m");
      assert.strictEqual(formatResetCountdown(parsed, NOW, false), "3h 15m");
    });

    it("should parse English and Vietnamese relative durations", () => {
      const t1 = parseRelativeResetMs("Resets in 3h 15m", NOW);
      assert.strictEqual(t1, NOW + (3 * 60 + 15) * 60000);
      assert.strictEqual(formatResetCountdown(t1, NOW, true), "3h15m");

      const t2 = parseRelativeResetMs("45m", NOW);
      assert.strictEqual(t2, NOW + 45 * 60000);
      assert.strictEqual(formatResetCountdown(t2, NOW, true), "45m");

      const t3 = parseRelativeResetMs("1d 2h", NOW);
      assert.strictEqual(t3, NOW + (26 * 3600000));
      assert.strictEqual(formatResetCountdown(t3, NOW, true), "1d 2h");

      const t4 = parseRelativeResetMs("Làm mới sau 2 giờ 30 phút", NOW);
      assert.strictEqual(t4, NOW + (2 * 60 + 30) * 60000);
      assert.strictEqual(formatResetCountdown(t4, NOW, false), "2h 30m");
    });

    it("should parse HH:MM local clock strings to the next occurrence", () => {
      const localNow = new Date(2026, 10, 30, 10, 0, 0).getTime();
      const sameDay = parseRelativeResetMs("Resets at 23:45", localNow);
      assert.strictEqual(formatResetClock(sameDay), "23:45");
      assert.ok(sameDay > localNow);

      const nextDay = parseRelativeResetMs("Resets at 08:30", localNow);
      assert.strictEqual(formatResetClock(nextDay), "08:30");
      assert.ok(nextDay > localNow);
      assert.strictEqual(new Date(nextDay).getDate(), 1);
    });

    it("should handle expired and under-1-minute countdowns", () => {
      assert.strictEqual(formatResetCountdown(NOW - 1000, NOW), "Đã reset");
      assert.strictEqual(formatResetCountdown(NOW, NOW), "Đã reset");
      assert.strictEqual(formatResetCountdown(NOW + 25000, NOW), "<1m");
      assert.strictEqual(formatResetCountdown(null, NOW), "");
      assert.strictEqual(formatResetCountdown(undefined, NOW), "");
    });
  });

  describe("getQuotaTier", () => {
    it("should classify good, warn, low, and unknown tiers", () => {
      assert.strictEqual(getQuotaTier(82).level, "good");
      assert.strictEqual(getQuotaTier(50).level, "good");
      assert.strictEqual(getQuotaTier(49).level, "warn");
      assert.strictEqual(getQuotaTier(20).level, "warn");
      assert.strictEqual(getQuotaTier(19).level, "low");
      assert.strictEqual(getQuotaTier(0).level, "low");
      assert.strictEqual(getQuotaTier(null).level, "unknown");
      assert.strictEqual(getQuotaTier(undefined).level, "unknown");
      assert.strictEqual(getQuotaTier(NaN).level, "unknown");
    });
  });

  describe("extractQuotaFromPayload", () => {
    const NOW = Date.UTC(2026, 10, 30, 12, 0, 0);

    it("should extract camelCase quotaInfo.remainingFraction and resetTime", () => {
      const payload = {
        clientModelConfigs: [
          {
            label: "Gemini 4 Neon (High)",
            modelOrAlias: { model: "gemini-4-neon-high" },
            quotaInfo: {
              remainingFraction: 0.82,
              resetTime: "2026-11-30T15:15:00.000Z",
            },
          },
          {
            label: "Claude 4.5 Sonnet",
            quotaInfo: {
              remainingFraction: 0.14,
              resetTime: "2026-11-30T13:00:00.000Z",
            },
          },
        ],
      };

      const res = extractQuotaFromPayload(payload, NOW);
      assert.strictEqual(res.length, 2);
      assert.strictEqual(res[0].label, "Gemini 4 Neon (High)");
      assert.strictEqual(res[0].remainingPct, 82);
      assert.strictEqual(res[0].resetAt, Date.parse("2026-11-30T15:15:00.000Z"));
      assert.strictEqual(res[1].label, "Claude 4.5 Sonnet");
      assert.strictEqual(res[1].remainingPct, 14);
    });

    it("should extract snake_case, remainingPercentage, and used/limit shapes", () => {
      const payload = {
        models: {
          "gemini-3-flash": {
            display_name: "Gemini 3 Flash",
            quota_info: {
              remaining_fraction: 0.65,
              reset_time: "2026-11-30T14:00:00.000Z",
            },
          },
          "gpt-5-mini": {
            name: "GPT-5 Mini",
            remainingPercentage: 40,
            resetsIn: "45m",
          },
          "claude-opus": {
            modelName: "Claude Opus",
            used: 80,
            limit: 100,
          },
        },
      };

      const res = extractQuotaFromPayload(payload, NOW);
      assert.strictEqual(res.length, 3);
      const byName = Object.fromEntries(res.map(x => [x.label, x]));
      assert.strictEqual(byName["Gemini 3 Flash"].remainingPct, 65);
      assert.strictEqual(byName["GPT-5 Mini"].remainingPct, 40);
      assert.strictEqual(byName["GPT-5 Mini"].resetAt, NOW + 45 * 60000);
      assert.strictEqual(byName["Claude Opus"].remainingPct, 20);
    });

    it("should extract title/bucketName, protobuf-JSON Timestamp objects, and stringified fractions", () => {
      const resetSec = Math.floor((NOW + 3 * 3600000) / 1000);
      const payload = {
        buckets: [
          {
            title: "Five Hour Limit",
            remainingFraction: "0.94",
            resetTime: { seconds: String(resetSec), nanos: 0 },
          },
          {
            bucketName: "Weekly Limit",
            percentRemaining: 60,
            reset_at: { seconds: resetSec + 86400, nanos: 0 },
          },
        ],
      };

      const res = extractQuotaFromPayload(payload, NOW);
      assert.strictEqual(res.length, 2);
      const byLabel = Object.fromEntries(res.map(x => [x.label, x]));
      assert.strictEqual(byLabel["Five Hour Limit"].remainingPct, 94);
      assert.strictEqual(byLabel["Five Hour Limit"].resetAt, resetSec * 1000);
      assert.strictEqual(byLabel["Weekly Limit"].remainingPct, 60);
      assert.strictEqual(byLabel["Weekly Limit"].resetAt, (resetSec + 86400) * 1000);
    });

    it("should safely handle circular references and invalid/null inputs", () => {
      assert.deepStrictEqual(extractQuotaFromPayload(null, NOW), []);
      assert.deepStrictEqual(extractQuotaFromPayload("not-an-object", NOW), []);
      assert.deepStrictEqual(extractQuotaFromPayload({}, NOW), []);

      const circular = {
        label: "Gemini Pro",
        quotaInfo: { remainingFraction: 0.5 },
      };
      circular.self = circular;
      const res = extractQuotaFromPayload(circular, NOW);
      assert.strictEqual(res.length, 1);
      assert.strictEqual(res[0].remainingPct, 50);
    });
  });

  describe("extractQuotaFromDomText", () => {
    const NOW = Date.UTC(2026, 10, 30, 12, 0, 0);

    it("should parse English and Vietnamese model quota rows and filter Theme Studio noise", () => {
      const items = [
        { text: "Dim Scrim 35%", ariaPercent: null },
        { text: "Sidebar Opacity 44%", ariaPercent: null },
        { text: "Acrylic Blur 24px 50%", ariaPercent: null },
        { text: "Gemini 4 Neon (High)\n82% remaining · Resets in 3h 15m", ariaPercent: null },
        { text: "Claude Sonnet\nCòn lại 45% · Làm mới sau 1 giờ 20 phút", ariaPercent: null },
        { text: "Gemini Flash\nResets in 20m", ariaPercent: "91" },
      ];

      const res = extractQuotaFromDomText(items, NOW);
      assert.strictEqual(res.length, 3);
      assert.strictEqual(res[0].label, "Gemini 4 Neon (High)");
      assert.strictEqual(res[0].remainingPct, 82);
      assert.strictEqual(res[0].resetAt, NOW + (3 * 60 + 15) * 60000);

      assert.strictEqual(res[1].label, "Claude Sonnet");
      assert.strictEqual(res[1].remainingPct, 45);
      assert.strictEqual(res[1].resetAt, NOW + (1 * 60 + 20) * 60000);

      assert.strictEqual(res[2].label, "Gemini Flash");
      assert.strictEqual(res[2].remainingPct, 91);
      assert.strictEqual(res[2].resetAt, NOW + 20 * 60000);
    });
  });

  describe("normalizeModelName, findMatchingModelQuota & mergeQuotaEntries", () => {
    it("should match Composer model names with UI prefixes cleanly", () => {
      assert.strictEqual(
        normalizeModelName("Orchestrator Gemini 4 Neon High"),
        "gemini 4 neon high"
      );
      assert.strictEqual(
        normalizeModelName("Gemini 4 Neon (High)"),
        "gemini 4 neon high"
      );

      const models = [
        { id: "claude-sonnet", label: "Claude 4.5 Sonnet", remainingPct: 60, resetAt: null },
        { id: "gemini-4-neon-high", label: "Gemini 4 Neon (High)", remainingPct: 82, resetAt: 12345 },
      ];

      const exact = findMatchingModelQuota(models, "Orchestrator Gemini 4 Neon High");
      assert.strictEqual(exact.matched, true);
      assert.strictEqual(exact.entry.label, "Gemini 4 Neon (High)");
      assert.strictEqual(exact.entry.remainingPct, 82);

      const partial = findMatchingModelQuota(models, "Gemini 4 Neon");
      assert.strictEqual(partial.matched, true);
      assert.strictEqual(partial.entry.label, "Gemini 4 Neon (High)");

      const fallback = findMatchingModelQuota(models, "Unknown Model XYZ");
      assert.strictEqual(fallback.matched, false);
      assert.strictEqual(fallback.entry.label, "Claude 4.5 Sonnet");

      assert.strictEqual(findMatchingModelQuota([], "Gemini 4 Neon"), null);
    });

    it("should merge newer quota entries while retaining prior models and resetAt", () => {
      const existing = [
        { id: "m1", label: "Gemini 4 Neon (High)", remainingPct: 90, resetAt: 50000, updatedAt: 100 },
        { id: "m2", label: "Claude Sonnet", remainingPct: 70, resetAt: 60000, updatedAt: 100 },
      ];
      const incoming = [
        { id: "m1", label: "Gemini 4 Neon (High)", remainingPct: 82, resetAt: null, updatedAt: 200 },
        { id: "m3", label: "GPT-5", remainingPct: 55, resetAt: 70000, updatedAt: 200 },
      ];

      const merged = mergeQuotaEntries(existing, incoming);
      assert.strictEqual(merged.length, 3);
      const byLabel = Object.fromEntries(merged.map(m => [m.label, m]));
      assert.strictEqual(byLabel["Gemini 4 Neon (High)"].remainingPct, 82);
      assert.strictEqual(byLabel["Gemini 4 Neon (High)"].resetAt, 50000);
      assert.strictEqual(byLabel["Claude Sonnet"].remainingPct, 70);
      assert.strictEqual(byLabel["GPT-5"].remainingPct, 55);
    });
  });

  describe("selectComposerButtonPair (Toolbar Detection)", () => {
    const inputRect = { top: 680, bottom: 730, left: 320, right: 980 };

    it("should pick model selector and Auto button in the live screenshot layout", () => {
      const buttons = [
        { id: "plus", text: "+", rect: { top: 742, bottom: 766, left: 330, right: 354, width: 24, height: 24 } },
        { id: "model", text: "Orchestrator Gemini 4 Neon High", rect: { top: 742, bottom: 766, left: 362, right: 560, width: 198, height: 24 } },
        { id: "auto", text: "Auto", rect: { top: 742, bottom: 766, left: 840, right: 890, width: 50, height: 24 } },
        { id: "mic", text: "", rect: { top: 742, bottom: 766, left: 896, right: 920, width: 24, height: 24 } },
        { id: "voice", text: "", rect: { top: 740, bottom: 768, left: 926, right: 954, width: 28, height: 28 } },
      ];

      const res = selectComposerButtonPair(buttons, inputRect);
      assert.ok(res);
      assert.strictEqual(res.modelBtn.id, "model");
      assert.strictEqual(res.rightBtn.id, "auto");
    });

    it("should fall back to right-side gap button when Auto button is absent", () => {
      const buttons = [
        { id: "plus", text: "+", rect: { top: 742, bottom: 766, left: 330, right: 354, width: 24, height: 24 } },
        { id: "model", text: "Gemini 4 Neon", rect: { top: 742, bottom: 766, left: 362, right: 490, width: 128, height: 24 } },
        { id: "mic", text: "", rect: { top: 742, bottom: 766, left: 896, right: 920, width: 24, height: 24 } },
        { id: "send", text: "", rect: { top: 740, bottom: 768, left: 926, right: 954, width: 28, height: 28 } },
      ];

      const res = selectComposerButtonPair(buttons, inputRect);
      assert.ok(res);
      assert.strictEqual(res.modelBtn.id, "model");
      assert.strictEqual(res.rightBtn.id, "mic");
    });

    it("should prefer model button near inputRect over earlier chat/header model buttons", () => {
      const buttons = [
        { id: "old-chip", text: "Gemini 3 Flash", rect: { top: 180, bottom: 204, left: 360, right: 460, width: 100, height: 24 } },
        { id: "old-action", text: "Copy", rect: { top: 180, bottom: 204, left: 600, right: 640, width: 40, height: 24 } },
        { id: "model", text: "Claude 4.5 Sonnet", rect: { top: 742, bottom: 766, left: 362, right: 500, width: 138, height: 24 } },
        { id: "auto", text: "Auto", rect: { top: 742, bottom: 766, left: 840, right: 890, width: 50, height: 24 } },
      ];

      const res = selectComposerButtonPair(buttons, inputRect);
      assert.ok(res);
      assert.strictEqual(res.modelBtn.id, "model");
      assert.strictEqual(res.rightBtn.id, "auto");
    });

    it("should return null when fewer than 2 valid buttons exist", () => {
      assert.strictEqual(selectComposerButtonPair([], inputRect), null);
      assert.strictEqual(selectComposerButtonPair([
        { id: "model", text: "Gemini 4 Neon", rect: { top: 742, bottom: 766, left: 362, right: 490, width: 128, height: 24 } },
      ], inputRect), null);
    });
  });

  describe("classifyQuotaBucket, orderQuotaEntries & selectBarQuotaSegments", () => {
    const NOW = Date.UTC(2026, 10, 30, 12, 0, 0);
    const sampleModels = [
      { id: "weekly-limit", label: "Weekly Limit", remainingPct: 60, resetAt: NOW + (3 * 24 + 13) * 3600000 },
      { id: "claude-gpt", label: "Claude and GPT models", remainingPct: 100, resetAt: null },
      { id: "five-hour-limit", label: "Five Hour Limit", remainingPct: 94, resetAt: NOW + (4 * 60 + 44) * 60000 },
    ];

    it("should classify and order Five Hour -> Weekly -> Claude/GPT", () => {
      assert.strictEqual(classifyQuotaBucket(sampleModels[2]).key, "five_hour");
      assert.strictEqual(classifyQuotaBucket(sampleModels[0]).key, "weekly");
      assert.strictEqual(classifyQuotaBucket(sampleModels[1]).key, "claude_gpt");

      const ordered = orderQuotaEntries(sampleModels);
      assert.deepStrictEqual(ordered.map(m => m.label), [
        "Five Hour Limit",
        "Weekly Limit",
        "Claude and GPT models",
      ]);
    });

    it("should display all 3 prioritized quotas when bar width is wide (420px)", () => {
      const segs = selectBarQuotaSegments(sampleModels, 420, NOW);
      assert.strictEqual(segs.length, 3);
      assert.strictEqual(segs[0].shortLabel, "5h");
      assert.strictEqual(segs[0].pct, 94);
      assert.strictEqual(segs[0].showReset, true);
      assert.strictEqual(segs[0].resetText, "4h44m");

      assert.strictEqual(segs[1].shortLabel, "Wk");
      assert.strictEqual(segs[1].pct, 60);
      assert.strictEqual(segs[1].showReset, true);
      assert.strictEqual(segs[1].resetText, "3d 13h");

      assert.strictEqual(segs[2].shortLabel, "C/G");
      assert.strictEqual(segs[2].pct, 100);
    });

    it("should display 5h and Weekly (dropping Claude/GPT) at medium width (230px)", () => {
      const segs = selectBarQuotaSegments(sampleModels, 230, NOW);
      assert.strictEqual(segs.length, 2);
      assert.strictEqual(segs[0].shortLabel, "5h");
      assert.strictEqual(segs[1].shortLabel, "Wk");
    });

    it("should display only 5h Limit when bar width is narrow (120px)", () => {
      const segs = selectBarQuotaSegments(sampleModels, 120, NOW);
      assert.strictEqual(segs.length, 1);
      assert.strictEqual(segs[0].shortLabel, "5h");
      assert.strictEqual(segs[0].pct, 94);
    });
  });

  describe("Connect-RPC Framing, Framed JSON & Protobuf Wire Decoding", () => {
    const NOW = Date.UTC(2026, 10, 30, 12, 0, 0);

    function encodeVarint(n) {
      const out = [];
      let v = BigInt(n);
      while (v >= 0x80n) {
        out.push(Number((v & 0x7fn) | 0x80n));
        v >>= 7n;
      }
      out.push(Number(v));
      return Buffer.from(out);
    }

    function protoVarintField(fieldNo, val) {
      return Buffer.concat([encodeVarint((fieldNo << 3) | 0), encodeVarint(val)]);
    }

    function protoFloat32Field(fieldNo, val) {
      const buf = Buffer.alloc(4);
      buf.writeFloatLE(val, 0);
      return Buffer.concat([encodeVarint((fieldNo << 3) | 5), buf]);
    }

    function protoBytesField(fieldNo, payload) {
      const b = Buffer.isBuffer(payload) ? payload : Buffer.from(String(payload), "utf8");
      return Buffer.concat([encodeVarint((fieldNo << 3) | 2), encodeVarint(b.length), b]);
    }

    function wrapConnectFrame(payloadBuf, flag = 0) {
      const hdr = Buffer.alloc(5);
      hdr.writeUInt8(flag, 0);
      hdr.writeUInt32BE(payloadBuf.length, 1);
      return Buffer.concat([hdr, payloadBuf]);
    }

    it("should unwrap multi-frame Connect-RPC envelopes and pass through raw payloads", () => {
      const f1 = Buffer.from('{"a":1}', "utf8");
      const f2 = Buffer.from('{"b":2}', "utf8");
      const trailer = Buffer.from('{"error":{}}', "utf8");
      const combined = Buffer.concat([
        wrapConnectFrame(f1, 0),
        wrapConnectFrame(f2, 0),
        wrapConnectFrame(trailer, 2),
      ]);

      const frames = unwrapRpcFrames(new Uint8Array(combined));
      assert.strictEqual(frames.length, 2);
      assert.strictEqual(Buffer.from(frames[0]).toString("utf8"), '{"a":1}');
      assert.strictEqual(Buffer.from(frames[1]).toString("utf8"), '{"b":2}');

      const raw = Buffer.from('{"plain":true}', "utf8");
      const rawFrames = unwrapRpcFrames(new Uint8Array(raw));
      assert.strictEqual(rawFrames.length, 1);
      assert.strictEqual(Buffer.from(rawFrames[0]).toString("utf8"), '{"plain":true}');
    });

    it("should extract JSON objects from plain JSON, Connect-RPC framed text, and SSE streams", () => {
      const plain = extractJsonObjectsFromText('{"x":1}');
      assert.deepStrictEqual(plain, [{ x: 1 }]);

      const framedText = "\x00\x00\x00\x00\x11" + '{"label":"Five Hour Limit","remainingFraction":0.94}';
      const framed = extractJsonObjectsFromText(framedText);
      assert.strictEqual(framed.length, 1);
      assert.strictEqual(framed[0].label, "Five Hour Limit");

      const sse = 'event: message\ndata: {"label":"Weekly Limit","remainingFraction":0.6}\n\ndata: {"ok":true}\n';
      const sseObjs = extractJsonObjectsFromText(sse);
      assert.strictEqual(sseObjs.length, 2);
      assert.strictEqual(sseObjs[0].label, "Weekly Limit");
    });

    it("should decode binary protobuf quota messages (unary & Connect-RPC framed)", () => {
      const resetSec1 = Math.floor((NOW + (4 * 60 + 44) * 60000) / 1000);
      const resetSec2 = Math.floor((NOW + (3 * 24 + 13) * 3600000) / 1000);

      const ts1 = protoVarintField(1, resetSec1);
      const ts2 = protoVarintField(1, resetSec2);

      const item1 = Buffer.concat([
        protoBytesField(1, "Five Hour Limit"),
        protoBytesField(2, Buffer.concat([
          protoFloat32Field(1, 0.94),
          protoBytesField(2, ts1),
        ])),
      ]);
      const item2 = Buffer.concat([
        protoBytesField(1, "Weekly Limit"),
        protoBytesField(2, Buffer.concat([
          protoFloat32Field(1, 0.60),
          protoBytesField(2, ts2),
        ])),
      ]);
      const item3 = Buffer.concat([
        protoBytesField(1, "Claude and GPT models"),
        protoBytesField(2, protoFloat32Field(1, 1.0)),
      ]);

      const rootProto = Buffer.concat([
        protoBytesField(1, item1),
        protoBytesField(1, item2),
        protoBytesField(1, item3),
      ]);

      const unaryRes = extractQuotaFromProtoBytes(new Uint8Array(rootProto), NOW);
      assert.strictEqual(unaryRes.length, 3);
      const byLabel = Object.fromEntries(unaryRes.map(x => [x.label, x]));
      assert.strictEqual(byLabel["Five Hour Limit"].remainingPct, 94);
      assert.strictEqual(byLabel["Five Hour Limit"].resetAt, resetSec1 * 1000);
      assert.strictEqual(byLabel["Weekly Limit"].remainingPct, 60);
      assert.strictEqual(byLabel["Weekly Limit"].resetAt, resetSec2 * 1000);
      assert.strictEqual(byLabel["Claude and GPT models"].remainingPct, 100);

      const framedProto = wrapConnectFrame(rootProto, 0);
      const framedRes = extractQuotaFromProtoBytes(new Uint8Array(framedProto), NOW);
      assert.strictEqual(framedRes.length, 3);
      assert.strictEqual(framedRes[0].remainingPct, 94);
    });
  });

  describe("Syntax & Version Consistency (v2.5.0)", () => {
    it("should compile studio.js with vm.Script without syntax errors", () => {
      const code = fs.readFileSync(STUDIO_PATH, "utf8");
      assert.doesNotThrow(() => {
        new vm.Script(code, { filename: "studio.js" });
      });
    });

    it("should align version 2.5.0 across package.json, studio.js, and install.ps1", () => {
      const pkg = JSON.parse(fs.readFileSync(PACKAGE_PATH, "utf8"));
      const studio = fs.readFileSync(STUDIO_PATH, "utf8");
      const installPs1 = fs.readFileSync(INSTALL_PS1_PATH, "utf8");

      assert.strictEqual(pkg.version, "2.5.0");
      assert.ok(studio.includes("v2.5.0"), "studio.js Theme Studio header must display v2.5.0");
      assert.ok(installPs1.includes("v2.5.0"), "install.ps1 must reference v2.5.0");
    });
  });
});
