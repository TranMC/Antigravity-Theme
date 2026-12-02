const { describe, it, before, after } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");

const REPO_ROOT = path.resolve(__dirname, "..");
const SCRIPT_PATH = path.join(REPO_ROOT, "scripts", "apply_kanagawa_config.js");
const THEME_DIR = path.join(REPO_ROOT, "kanagawa-theme");
const CONFIG_PATH = path.join(THEME_DIR, "kanagawa.config.json");
const CSS_PATH = path.join(THEME_DIR, "kanagawa.css");
const LOADING_PATH = path.join(THEME_DIR, "loading.html");
const PROFILES_DIR = path.join(THEME_DIR, "profiles");

const {
  PRESETS,
  sanitizeProfileName,
  buildSurfaceOverrideBlock,
  hexToRgb,
} = require(SCRIPT_PATH);

function runScript(args, options = {}) {
  return execFileSync(process.execPath, [SCRIPT_PATH, ...args], {
    cwd: REPO_ROOT,
    encoding: "utf8",
    ...options,
  });
}

describe("Antigravity Kanagawa Theme - CI & Automation Tests", () => {
  describe("Presets Validity & CSS Brace Balance", () => {
    const HEX_REGEX = /^#[0-9a-fA-F]{3,8}$/;
    const REQUIRED_DARK_KEYS = [
      "chromeBg", "chromeFg", "primary",
      "accentBlue", "accentAqua", "accentGreen", "accentPink", "accentViolet", "accentOrange",
      "text", "textMuted", "textSubtle",
      "surfaceBase", "sidebarBase", "overlayBase", "scrimBase", "selection",
    ];
    const REQUIRED_LIGHT_KEYS = [
      "chromeBg", "chromeFg", "primary",
      "text", "textMuted",
      "paper0", "paper1", "paper2", "paper3",
      "surfaceBase", "sidebarBase", "overlayBase", "scrimBase",
    ];

    it("should export PRESETS with all expected presets", () => {
      assert.ok(PRESETS, "PRESETS should be exported");
      const expectedPresets = [
        "kanagawa-wave",
        "kanagawa-dragon",
        "sakura-dusk",
        "midnight-aqua",
        "catppuccin-mocha",
        "catppuccin",
        "tokyo-night",
        "nord",
        "gruvbox-dark",
        "gruvbox",
        "dracula",
      ];
      for (const presetName of expectedPresets) {
        assert.ok(
          PRESETS[presetName],
          `Expected preset "${presetName}" to exist in PRESETS`
        );
      }
    });

    it("should validate color structure and valid hex values for every preset", () => {
      for (const [presetName, preset] of Object.entries(PRESETS)) {
        assert.ok(preset.agentAvatar, `Preset ${presetName} must have agentAvatar`);
        assert.ok(Array.isArray(preset.agentAvatar.bgStops), `Preset ${presetName} agentAvatar.bgStops must be array`);
        assert.ok(Array.isArray(preset.agentAvatar.iconStops), `Preset ${presetName} agentAvatar.iconStops must be array`);
        for (const c of preset.agentAvatar.bgStops) {
          assert.match(c, HEX_REGEX, `Preset ${presetName} bgStop invalid: ${c}`);
        }
        for (const c of preset.agentAvatar.iconStops) {
          assert.match(c, HEX_REGEX, `Preset ${presetName} iconStop invalid: ${c}`);
        }

        assert.ok(preset.dark, `Preset ${presetName} must have dark palette`);
        for (const key of REQUIRED_DARK_KEYS) {
          assert.ok(preset.dark[key], `Preset ${presetName} dark missing ${key}`);
          assert.match(preset.dark[key], HEX_REGEX, `Preset ${presetName} dark.${key} must be valid hex`);
        }

        assert.ok(preset.light, `Preset ${presetName} must have light palette`);
        for (const key of REQUIRED_LIGHT_KEYS) {
          assert.ok(preset.light[key], `Preset ${presetName} light missing ${key}`);
          assert.match(preset.light[key], HEX_REGEX, `Preset ${presetName} light.${key} must be valid hex`);
        }
      }
    });

    it("should produce balanced CSS braces for every preset via dry-run", () => {
      const presetNames = Object.keys(PRESETS);
      for (const name of presetNames) {
        const stdout = runScript(["--preset", name, "--dry-run"]);
        const match = stdout.match(/braces:\s*(\d+)\s*\/\s*(\d+)/);
        assert.ok(match, `Dry-run for preset ${name} should report braces count`);
        const openBraces = parseInt(match[1], 10);
        const closeBraces = parseInt(match[2], 10);
        assert.strictEqual(
          openBraces,
          closeBraces,
          `Preset ${name} has unbalanced CSS braces: ${openBraces} open vs ${closeBraces} close`
        );
        assert.ok(openBraces > 0, `Preset ${name} should have > 0 braces`);
      }
    });
  });

  describe("Font & UI Opacity Injection", () => {
    it("should inject custom font-family with native Antigravity fallback stack into surface override CSS", () => {
      const fakeCfg = {
        fontFamily: "Fira Code, monospace",
        dark: PRESETS["kanagawa-wave"].dark,
        light: PRESETS["kanagawa-wave"].light,
      };
      const css = buildSurfaceOverrideBlock(fakeCfg);
      assert.ok(css.includes('--font-family: Fira Code, monospace, "Inter", "Google Sans"'));
      assert.ok(css.includes('font-family: Fira Code, monospace, "Inter", "Google Sans"'));
      assert.ok(css.includes("sans-serif !important;"));
    });

    it("should inject custom ui-opacity into surface override CSS", () => {
      const fakeCfg = {
        uiOpacity: 0.75,
        dark: PRESETS["kanagawa-wave"].dark,
        light: PRESETS["kanagawa-wave"].light,
      };
      const css = buildSurfaceOverrideBlock(fakeCfg);
      assert.ok(css.includes("--ui-opacity: 0.75 !important;"));
      assert.ok(css.includes("--agy-sidebar-alpha: 0.75 !important;"));
    });

    it("should support --font-family and --ui-opacity via CLI dry-run with balanced braces", () => {
      const stdout = runScript([
        "--preset", "tokyo-night",
        "--font-family", "JetBrains Mono",
        "--ui-opacity", "0.85",
        "--dry-run",
      ]);
      const match = stdout.match(/braces:\s*(\d+)\s*\/\s*(\d+)/);
      assert.ok(match, "Output should contain brace counts");
      const openBraces = parseInt(match[1], 10);
      const closeBraces = parseInt(match[2], 10);
      assert.strictEqual(openBraces, closeBraces, "CSS braces must be balanced with custom font and opacity");
    });

    it("should reject invalid --ui-opacity out of range (0.1 - 1.0)", () => {
      assert.throws(() => {
        runScript(["--ui-opacity", "1.5", "--dry-run"], { stdio: "pipe" });
      }, /Invalid --ui-opacity/);

      assert.throws(() => {
        runScript(["--ui-opacity", "0.05", "--dry-run"], { stdio: "pipe" });
      }, /Invalid --ui-opacity/);

      assert.throws(() => {
        runScript(["--ui-opacity", "not-a-number", "--dry-run"], { stdio: "pipe" });
      }, /Invalid --ui-opacity/);
    });
  });

  describe("Profiles Manager: Save, Load, List, Delete", () => {
    const testProfileName = "__citest_temp_profile__";
    const testProfilePath = path.join(PROFILES_DIR, `${testProfileName}.json`);
    let origConfig = null;
    let origCss = null;
    let origLoading = null;

    before(() => {
      origConfig = fs.readFileSync(CONFIG_PATH, "utf8");
      origCss = fs.readFileSync(CSS_PATH, "utf8");
      origLoading = fs.existsSync(LOADING_PATH) ? fs.readFileSync(LOADING_PATH, "utf8") : null;
      if (fs.existsSync(testProfilePath)) {
        fs.unlinkSync(testProfilePath);
      }
    });

    after(() => {
      if (fs.existsSync(testProfilePath)) {
        fs.unlinkSync(testProfilePath);
      }
      if (origConfig !== null) fs.writeFileSync(CONFIG_PATH, origConfig, "utf8");
      if (origCss !== null) fs.writeFileSync(CSS_PATH, origCss, "utf8");
      if (origLoading !== null) fs.writeFileSync(LOADING_PATH, origLoading, "utf8");
    });

    it("should sanitize profile names correctly", () => {
      assert.strictEqual(sanitizeProfileName("my-custom-profile"), "my-custom-profile");
      assert.strictEqual(sanitizeProfileName("profile_backup.json"), "profile_backup");
      assert.strictEqual(sanitizeProfileName("  spaced-profile  "), "spaced-profile");
      assert.throws(() => sanitizeProfileName(""), /non-empty string/);
      assert.throws(() => sanitizeProfileName("   "), /Invalid profile name/);
      assert.throws(() => sanitizeProfileName("invalid name!"), /Invalid profile name/);
    });

    it("should save a profile to disk", () => {
      const stdout = runScript([
        "--preset", "nord",
        "--font-family", "Fira Code",
        "--ui-opacity", "0.80",
        "--save-profile", testProfileName,
        "--dry-run",
      ]);
      assert.ok(stdout.includes(`Would save profile "${testProfileName}"`));
      assert.ok(!fs.existsSync(testProfilePath), "dry-run should not write file to disk");

      // Save without dry-run
      const saveOut = runScript([
        "--preset", "nord",
        "--font-family", "Fira Code",
        "--ui-opacity", "0.80",
        "--save-profile", testProfileName,
      ]);
      assert.ok(saveOut.includes(`Saved profile "${testProfileName}"`));
      assert.ok(fs.existsSync(testProfilePath), "Profile file should exist on disk");

      const savedJson = JSON.parse(fs.readFileSync(testProfilePath, "utf8"));
      assert.strictEqual(savedJson.preset, "nord");
      assert.strictEqual(savedJson.fontFamily, "Fira Code");
      assert.strictEqual(savedJson.uiOpacity, 0.8);
    });

    it("should list available profiles", () => {
      const stdout = runScript(["--list-profiles"]);
      assert.ok(stdout.includes("Available profiles:"));
      assert.ok(stdout.includes(testProfileName));
    });

    it("should load an existing profile via --load-profile and --profile", () => {
      const loadOut1 = runScript(["--load-profile", testProfileName, "--dry-run"]);
      assert.ok(loadOut1.includes(`Loaded profile "${testProfileName}"`));
      assert.ok(loadOut1.includes("[dry-run]"));

      const loadOut2 = runScript(["--profile", testProfileName, "--dry-run"]);
      assert.ok(loadOut2.includes(`Loaded profile "${testProfileName}"`));
      assert.ok(loadOut2.includes("[dry-run]"));
    });

    it("should throw error when loading non-existent profile", () => {
      assert.throws(() => {
        runScript(["--load-profile", "__non_existent_profile_xyz__", "--dry-run"], { stdio: "pipe" });
      }, /Profile "__non_existent_profile_xyz__" not found/);
    });

    it("should delete profile via --delete-profile", () => {
      assert.ok(fs.existsSync(testProfilePath), "Profile file should exist before delete");
      const delOut = runScript(["--delete-profile", testProfileName]);
      assert.ok(delOut.includes(`Profile "${testProfileName}" deleted.`));
      assert.ok(!fs.existsSync(testProfilePath), "Profile file should be deleted from disk");

      // Deleting again should handle gracefully
      const delAgain = runScript(["--delete-profile", testProfileName]);
      assert.ok(delAgain.includes("does not exist"));
    });
  });

  describe("Dry-run Behavior", () => {
    it("should not modify config or CSS files when --dry-run is supplied", () => {
      const configBefore = fs.readFileSync(CONFIG_PATH, "utf8");
      const cssBefore = fs.readFileSync(CSS_PATH, "utf8");

      const stdout = runScript(["--preset", "dracula", "--dry-run"]);
      assert.ok(stdout.includes("[dry-run] CSS bytes:"));
      assert.ok(stdout.includes("[dry-run] loading.html bytes:"));

      const configAfter = fs.readFileSync(CONFIG_PATH, "utf8");
      const cssAfter = fs.readFileSync(CSS_PATH, "utf8");

      assert.strictEqual(configBefore, configAfter, "Config file must not change during dry-run");
      assert.strictEqual(cssBefore, cssAfter, "CSS file must not change during dry-run");
    });
  });

  describe("Batch & PowerShell Scripts Validation", () => {
    it("should properly escape '&' as '^&' in echo lines of .bat scripts to prevent 'not recognized as command' errors", () => {
      const batFiles = ["install.bat", "uninstall.bat", "customize-kanagawa.bat", "switch-theme.bat"];
      for (const file of batFiles) {
        const fullPath = path.join(REPO_ROOT, file);
        assert.ok(fs.existsSync(fullPath), `${file} should exist`);
        const lines = fs.readFileSync(fullPath, "utf8").split(/\r?\n/);
        for (let i = 0; i < lines.length; i++) {
          const line = lines[i].trim();
          if (/^echo\s+/i.test(line)) {
            const unescapedAmpersand = /(^|[^^])&/.test(line);
            assert.strictEqual(
              unescapedAmpersand,
              false,
              `${file}:${i + 1} has unescaped '&' in echo statement: "${line}"`
            );
          }
        }
      }
    });

    it("should support Antigravity v44.9.1+ (loadHubWindowUrl) and 2.37.0+ anchors in install.ps1", () => {
      const installPs1 = fs.readFileSync(path.join(REPO_ROOT, "install.ps1"), "utf8");
      assert.ok(installPs1.includes("loadHubWindowUrl"), "install.ps1 must support loadHubWindowUrl for v44.9.1+");
      assert.ok(installPs1.includes("void win.loadURL(url);"), "install.ps1 must retain backward compatibility for win.loadURL");
      assert.ok(installPs1.includes("(0, loadingOverlay_1.attachLoadingOverlay)("), "install.ps1 must match attachLoadingOverlay prefix for 2.37.0+ options support");
      assert.ok(installPs1.includes("hasCustomWindowControls"), "install.ps1 must support 2.37.0+ ipcHandlers hasCustomWindowControls anchor");
      assert.ok(installPs1.includes("!(0, utils_1.isMacOS)()"), "install.ps1 must support v44.9.1+ ipcHandlers anchor");
      assert.ok(installPs1.includes("scripts\\asar.js"), "install.ps1 must prefer pure Node.js scripts\\asar.js helper");
      assert.ok(installPs1.includes("RequireUnpacked"), "install.ps1 must validate unpacked metadata requirement on repack");
      assert.ok(installPs1.includes("Test-AsarHeaderValid"), "install.ps1 must validate asar pickle header and self-heal from backup");
    });

    it("should pack valid Chromium Pickle asar headers without trailing null bytes inside json_len in scripts/asar.py", () => {
      const asarPy = fs.readFileSync(path.join(REPO_ROOT, "scripts", "asar.py"), "utf8");
      assert.ok(asarPy.includes("unpadded_json_len = len(json_bytes)"), "asar.py must store unpadded JSON byte length");
      assert.ok(asarPy.includes("base_offset = 8 + header_size_total"), "asar.py must align extraction base_offset to 8 + header_size_total");
      assert.ok(asarPy.includes("_merge_unpacked_nodes"), "asar.py must preserve unpacked file metadata");
    });

    it("should roundtrip packed and unpacked metadata in scripts/asar.js", () => {
      const {
        readAsarHeader,
        validateAsarHeader,
        extractAsar,
        packAsar,
      } = require(path.join(REPO_ROOT, "scripts", "asar.js"));

      const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "kanagawa-asar-test-"));
      try {
        const mockAsar = path.join(tmpRoot, "mock.asar");
        const extractDir = path.join(tmpRoot, "extracted");
        const repackedAsar = path.join(tmpRoot, "repacked.asar");
        const verifyDir = path.join(tmpRoot, "verified");

        const fileContent = Buffer.from("console.log('hello');\n", "utf8");
        const mockHeader = {
          files: {
            dist: {
              files: {
                "utils.js": {
                  size: fileContent.length,
                  offset: "0",
                },
              },
            },
            node_modules: {
              files: {
                "chrome-devtools-mcp": {
                  files: {
                    "index.js": {
                      size: 123,
                      unpacked: true,
                    },
                  },
                },
              },
            },
          },
        };
        const jsonBytes = Buffer.from(JSON.stringify(mockHeader), "utf8");
        const pad = (4 - (jsonBytes.length % 4)) % 4;
        const hPay = jsonBytes.length + pad + 4;
        const hTot = hPay + 4;
        const hdr = Buffer.alloc(16 + jsonBytes.length + pad, 0);
        hdr.writeUInt32LE(4, 0);
        hdr.writeUInt32LE(hTot, 4);
        hdr.writeUInt32LE(hPay, 8);
        hdr.writeUInt32LE(jsonBytes.length, 12);
        jsonBytes.copy(hdr, 16);
        fs.writeFileSync(mockAsar, Buffer.concat([hdr, fileContent]));

        assert.strictEqual(validateAsarHeader(mockAsar, { requireUnpacked: true }), true);
        extractAsar(mockAsar, extractDir);

        const extractedUtils = path.join(extractDir, "dist", "utils.js");
        assert.strictEqual(fs.readFileSync(extractedUtils, "utf8"), fileContent.toString("utf8"));
        const updatedText = "console.log('patched-v2.5.0');\n";
        fs.writeFileSync(extractedUtils, updatedText, "utf8");

        packAsar(extractDir, repackedAsar);
        assert.strictEqual(validateAsarHeader(repackedAsar, { requireUnpacked: true }), true);

        const repackedMeta = readAsarHeader(repackedAsar).header;
        assert.strictEqual(
          repackedMeta.files.node_modules.files["chrome-devtools-mcp"].files["index.js"].unpacked,
          true,
          "Unpacked entry must be preserved verbatim after pack"
        );

        extractAsar(repackedAsar, verifyDir);
        assert.strictEqual(
          fs.readFileSync(path.join(verifyDir, "dist", "utils.js"), "utf8"),
          updatedText
        );
      } finally {
        fs.rmSync(tmpRoot, { recursive: true, force: true });
      }
    });

    it("should compile patch/pixelTheme.js cleanly and support 2.37.0+ options and customWindowControls", () => {
      const pixelThemePath = path.join(REPO_ROOT, "patch", "pixelTheme.js");
      const code = fs.readFileSync(pixelThemePath, "utf8");
      assert.doesNotThrow(() => {
        new vm.Script(code, { filename: "pixelTheme.js" });
      });
      assert.ok(
        code.includes("function attachPixelLoadingOverlay(win, foregroundColor, backgroundColor, options = {})"),
        "attachPixelLoadingOverlay must accept options parameter"
      );
      assert.ok(
        code.includes("function hasCustomWindowControls(win)"),
        "pixelTheme.js must check hasCustomWindowControls"
      );
    });
  });
});
