(() => {
  const IS_BROWSER = typeof window !== 'undefined' && typeof document !== 'undefined';
  if (IS_BROWSER) {
    if (window.__agy_studio_v22_loaded) return 'already-present';
    window.__agy_studio_v22_loaded = true;
  }

  const PRESETS = {
    "kanagawa-wave": {
      name: "Kanagawa Wave",
      desc: "Mặc định Dark & Light",
      swatches: ["#131720", "#E6C384", "#7E9CD8", "#7AA89F"],
      agentAvatar: {
        bgStops: ["#FAF7E6", "#F6ECC9", "#EBE3CC"],
        iconStops: ["#1F6E97", "#285C84", "#0E3252"]
      },
      dark: {
        chromeBg: "#131720",
        surfaceBase: "#11161F",
        sidebarBase: "#0E121A",
        overlayBase: "#0F141D",
        scrimBase: "#0B0F17",
        accentBlue: "#7E9CD8",
        accentAqua: "#7AA89F",
        selection: "#2D4F67"
      },
      light: {
        chromeBg: "#E5DDB0",
        surfaceBase: "#F7F3D6",
        sidebarBase: "#EBE5C2",
        overlayBase: "#F2ECBC",
        scrimBase: "#F2ECBC",
        primary: "#43436C"
      }
    },
    "kanagawa-dragon": {
      name: "Kanagawa Dragon",
      desc: "Tối ấm áp & trầm mặc",
      swatches: ["#151412", "#C4B28A", "#8BA4B0", "#8EA4A2"],
      agentAvatar: {
        bgStops: ["#F3ECD8", "#E6D9B8", "#D8C89E"],
        iconStops: ["#8EA4A2", "#625E5A", "#1D1C19"]
      },
      dark: {
        chromeBg: "#151412",
        surfaceBase: "#181614",
        sidebarBase: "#131210",
        overlayBase: "#1A1815",
        scrimBase: "#100F0E",
        accentBlue: "#8BA4B0",
        accentAqua: "#8EA4A2",
        selection: "#2D4F67"
      },
      light: {
        chromeBg: "#E6DEC8",
        surfaceBase: "#F5EFE0",
        sidebarBase: "#EAE2CE",
        overlayBase: "#F3ECD8",
        scrimBase: "#F3ECD8",
        primary: "#4D699B"
      }
    },
    "sakura-dusk": {
      name: "Sakura Dusk",
      desc: "Hồng tím hoàng hôn",
      swatches: ["#171421", "#E6A9BD", "#A3B8EF", "#9CD5C9"],
      agentAvatar: {
        bgStops: ["#FCECF2", "#F7D9E4", "#ECC3D3"],
        iconStops: ["#957FB8", "#7E5A88", "#4A2E56"]
      },
      dark: {
        chromeBg: "#171421",
        surfaceBase: "#1B1626",
        sidebarBase: "#14101D",
        overlayBase: "#1D1729",
        scrimBase: "#120E1A",
        accentBlue: "#A3B8EF",
        accentAqua: "#9CD5C9",
        selection: "#47325C"
      },
      light: {
        chromeBg: "#F3E4EA",
        surfaceBase: "#FCF5F8",
        sidebarBase: "#F4E7EC",
        overlayBase: "#FAF0F4",
        scrimBase: "#FAF0F4",
        primary: "#7D486D"
      }
    },
    "midnight-aqua": {
      name: "Midnight Aqua",
      desc: "Xanh biển đêm sâu thẳm",
      swatches: ["#0D1520", "#73DACA", "#7AA2F7", "#7DCFFF"],
      agentAvatar: {
        bgStops: ["#E6F7F5", "#CBECE8", "#B4DFDA"],
        iconStops: ["#1E7898", "#185978", "#0B354D"]
      },
      dark: {
        chromeBg: "#0D1520",
        surfaceBase: "#0F1926",
        sidebarBase: "#0B121C",
        overlayBase: "#101B29",
        scrimBase: "#091019",
        accentBlue: "#7AA2F7",
        accentAqua: "#7DCFFF",
        selection: "#1E425E"
      },
      light: {
        chromeBg: "#DCECEF",
        surfaceBase: "#F3FAFB",
        sidebarBase: "#E3F0F3",
        overlayBase: "#EDF6F8",
        scrimBase: "#EDF6F8",
        primary: "#1C6B78"
      }
    },
    "catppuccin-mocha": {
      name: "Catppuccin Mocha",
      desc: "Tím pastel dịu mắt",
      swatches: ["#181825", "#CBA6F7", "#89B4FA", "#A6E3A1"],
      agentAvatar: {
        bgStops: ["#EFF1F5", "#E6E9EF", "#DCE0E8"],
        iconStops: ["#CBA6F7", "#89B4FA", "#74C7EC"]
      },
      dark: {
        chromeBg: "#181825",
        surfaceBase: "#1E1E2E",
        sidebarBase: "#181825",
        overlayBase: "#313244",
        scrimBase: "#11111B",
        accentBlue: "#89B4FA",
        accentAqua: "#94E2D5",
        selection: "#45475A"
      },
      light: {
        chromeBg: "#E6E9EF",
        surfaceBase: "#EFF1F5",
        sidebarBase: "#E6E9EF",
        overlayBase: "#FFFFFF",
        scrimBase: "#DCE0E8",
        primary: "#8839EF"
      }
    },
    "tokyo-night": {
      name: "Tokyo Night",
      desc: "Tokyo neon xanh tím",
      swatches: ["#16161E", "#7AA2F7", "#BB9AF7", "#73DACA"],
      agentAvatar: {
        bgStops: ["#E9EBF0", "#DDE0EA", "#D0D5E3"],
        iconStops: ["#7AA2F7", "#BB9AF7", "#2E7DE9"]
      },
      dark: {
        chromeBg: "#16161E",
        surfaceBase: "#1A1B26",
        sidebarBase: "#16161E",
        overlayBase: "#1F2335",
        scrimBase: "#13141C",
        accentBlue: "#7AA2F7",
        accentAqua: "#73DACA",
        selection: "#283457"
      },
      light: {
        chromeBg: "#D5D6DB",
        surfaceBase: "#F2F3F7",
        sidebarBase: "#E1E2E7",
        overlayBase: "#E9EBF0",
        scrimBase: "#D0D5E3",
        primary: "#2E7DE9"
      }
    },
    "nord": {
      name: "Nord",
      desc: "Băng tuyết Bắc Âu",
      swatches: ["#242933", "#88C0D0", "#81A1C1", "#A3BE8C"],
      agentAvatar: {
        bgStops: ["#ECEFF4", "#E5E9F0", "#D8DEE9"],
        iconStops: ["#88C0D0", "#81A1C1", "#5E81AC"]
      },
      dark: {
        chromeBg: "#242933",
        surfaceBase: "#2E3440",
        sidebarBase: "#242933",
        overlayBase: "#3B4252",
        scrimBase: "#1F232A",
        accentBlue: "#81A1C1",
        accentAqua: "#8FBCBB",
        selection: "#434C5E"
      },
      light: {
        chromeBg: "#D8DEE9",
        surfaceBase: "#F2F4F8",
        sidebarBase: "#E5E9F0",
        overlayBase: "#ECEFF4",
        scrimBase: "#D8DEE9",
        primary: "#5E81AC"
      }
    },
    "gruvbox-dark": {
      name: "Gruvbox Dark",
      desc: "Retro ấm áp cổ điển",
      swatches: ["#1D2021", "#FABD2F", "#83A598", "#B8BB26"],
      agentAvatar: {
        bgStops: ["#FBF1C7", "#EBDBB2", "#D5C4A1"],
        iconStops: ["#FABD2F", "#FE8019", "#AF3A03"]
      },
      dark: {
        chromeBg: "#1D2021",
        surfaceBase: "#282828",
        sidebarBase: "#1D2021",
        overlayBase: "#3C3836",
        scrimBase: "#141617",
        accentBlue: "#83A598",
        accentAqua: "#8EC07C",
        selection: "#504945"
      },
      light: {
        chromeBg: "#E0D3A8",
        surfaceBase: "#F9F5D7",
        sidebarBase: "#EFE4B8",
        overlayBase: "#FBF1C7",
        scrimBase: "#D5C4A1",
        primary: "#B57614"
      }
    },
    "dracula": {
      name: "Dracula",
      desc: "Gothic tím & hồng neon",
      swatches: ["#1E1F29", "#BD93F9", "#FF79C6", "#50FA7B"],
      agentAvatar: {
        bgStops: ["#F8F8F2", "#ECECF0", "#E0E1E7"],
        iconStops: ["#FF79C6", "#BD93F9", "#8BE9FD"]
      },
      dark: {
        chromeBg: "#1E1F29",
        surfaceBase: "#282A36",
        sidebarBase: "#21222C",
        overlayBase: "#343746",
        scrimBase: "#191A21",
        accentBlue: "#8BE9FD",
        accentAqua: "#8BE9FD",
        selection: "#44475A"
      },
      light: {
        chromeBg: "#EAE9E4",
        surfaceBase: "#FFFFFF",
        sidebarBase: "#F0F0F4",
        overlayBase: "#F8F8F2",
        scrimBase: "#E4E5EA",
        primary: "#7B5EA7"
      }
    }
  };

  const DEFAULT_FONT_STACK = '"Inter", "Google Sans", "Google Sans Text", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

  function hexToRgb(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return "20, 24, 32";
    const n = parseInt(m[1], 16);
    return ((n >> 16) & 255) + ", " + ((n >> 8) & 255) + ", " + (n & 255);
  }

  function buildGeminiStarSvgUrl(bgStops, iconStops) {
    const bg1 = bgStops[0] || "#FAF7E6";
    const bg2 = bgStops[1] || "#F6ECC9";
    const bg3 = bgStops[2] || "#EBE3CC";
    const ic1 = iconStops[0] || "#1F6E97";
    const ic2 = iconStops[1] || "#285C84";
    const ic3 = iconStops[2] || "#0E3252";
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
      '<defs>' +
      '<radialGradient id="rb" cx="50%" cy="50%" r="50%">' +
      '<stop offset="0%" stop-color="' + bg1 + '" stop-opacity="0.95"/>' +
      '<stop offset="65%" stop-color="' + bg2 + '" stop-opacity="0.85"/>' +
      '<stop offset="100%" stop-color="' + bg3 + '" stop-opacity="0.75"/>' +
      '</radialGradient>' +
      '<linearGradient id="si" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="' + ic1 + '"/>' +
      '<stop offset="50%" stop-color="' + ic2 + '"/>' +
      '<stop offset="100%" stop-color="' + ic3 + '"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<circle cx="50" cy="50" r="46" fill="url(#rb)"/>' +
      '<path d="M50 16 C50 34 34 50 16 50 C34 50 50 66 50 84 C50 66 66 50 84 50 C66 50 50 34 50 16 Z" fill="url(#si)"/>' +
      '</svg>';
    return 'url("data:image/svg+xml;utf8,' + encodeURIComponent(svg) + '")';
  }

  function applyRuntimeTheme() {
    try {
      const presetKey = localStorage.getItem('agy_selected_preset');
      const preset = (presetKey && PRESETS[presetKey]) ? PRESETS[presetKey] : null;
      const savedWp = localStorage.getItem('agy_custom_wallpaper');
      const dim = localStorage.getItem('agy_wallpaper_dim') || '35';
      const blur = localStorage.getItem('agy_glass_blur') || '24';
      const rawAlpha = localStorage.getItem('agy_sidebar_alpha');
      const sidebarAlpha = (parseInt(rawAlpha || '44') / 100).toFixed(2);
      const font = localStorage.getItem('agy_font_family') || '';

      let style = document.getElementById('agy-runtime-theme-style');
      if (!style) {
        style = document.createElement('style');
        style.id = 'agy-runtime-theme-style';
        document.head.appendChild(style);
      }

      let css = `
:root {
  --agy-glass-blur: ${blur}px !important;
  ${rawAlpha ? `--agy-sidebar-alpha: ${sidebarAlpha} !important;` : ''}
}
`;

      if (preset) {
        const d = preset.dark;
        const l = preset.light;
        const dSurf = hexToRgb(d.surfaceBase);
        const dSide = hexToRgb(d.sidebarBase);
        const dOver = hexToRgb(d.overlayBase);
        const dScrim = hexToRgb(d.scrimBase);
        const dBlue = hexToRgb(d.accentBlue);
        const dAqua = hexToRgb(d.accentAqua);
        const dSel = hexToRgb(d.selection);

        const lSurf = hexToRgb(l.surfaceBase);
        const lSide = hexToRgb(l.sidebarBase);
        const lOver = hexToRgb(l.overlayBase);
        const lPri = hexToRgb(l.primary);

        css += `
html { background-color: ${d.chromeBg} !important; }

body:not(.theme-light),
body[data-agy-theme]:not(.theme-light),
body[data-agy-theme]:not(.theme-light) .agy-inset-shell {
  --sidebar: rgba(${dSide}, 0.64) !important;
  --sidebar-secondary: rgba(${dSel}, 0.72) !important;
  --card: rgba(${dSurf}, 0.68) !important;
  --card-border: rgba(${dBlue}, 0.16) !important;
  --card-edge: rgba(${dAqua}, 0.14) !important;
  --border: rgba(${dBlue}, 0.12) !important;
  --glass: rgba(${dSurf}, 0.80) !important;
  --glass-border: rgba(${dAqua}, 0.28) !important;
  --onyx-frame: rgba(${dOver}, 0.84) !important;
  --onyx-well: rgba(${dSel}, 0.45) !important;
  --onyx-raised: rgba(${dSurf}, 0.90) !important;
  --onyx-selected: rgba(${dSel}, 0.82) !important;
}

body:not(.theme-light):not([data-has-browser-hole="true"]) .browser-hole-ancestor[data-side-panel-focus-scope="true"]:not([data-has-browser-hole="true"]),
body:not(.theme-light) [data-main-content-body],
body:not(.theme-light) [role="navigation"][aria-label="Sidebar"],
body:not(.theme-light) [data-testid="conversation-list-sidebar"] {
  background-color: rgba(${dSide}, ${sidebarAlpha}) !important;
  border-color: rgba(${dAqua}, 0.18) !important;
}

body:not(.theme-light) .agy-overlay,
body:not(.theme-light) .surface-glass,
body:not(.theme-light) .px-menu-content:not(:empty),
body:not(.theme-light) [role="tooltip"],
body:not(.theme-light) [role="dialog"],
body:not(.theme-light) [role="menu"],
body:not(.theme-light) [role="listbox"] {
  background-color: rgba(${dOver}, 0.98) !important;
  border-color: rgba(${dBlue}, 0.22) !important;
}

body.theme-light,
body.theme-light[data-agy-theme],
body.theme-light[data-agy-theme] .agy-inset-shell {
  --sidebar: rgba(${lSide}, 0.74) !important;
  --card: rgba(${lSurf}, 0.78) !important;
  --card-border: rgba(${lPri}, 0.14) !important;
  --card-edge: rgba(${lPri}, 0.12) !important;
  --border: rgba(${lPri}, 0.11) !important;
}
body.theme-light [role="navigation"][aria-label="Sidebar"],
body.theme-light [data-testid="conversation-list-sidebar"] {
  background-color: rgba(${lSide}, 0.88) !important;
}
body.theme-light .agy-overlay,
body.theme-light .surface-glass,
body.theme-light [role="dialog"],
body.theme-light [role="menu"],
body.theme-light [role="listbox"] {
  background-color: rgba(${lOver}, 0.96) !important;
}
`;

        if (!savedWp) {
          css += `
body:not(.theme-light)::before {
  background-color: ${d.chromeBg} !important;
  background-image:
    radial-gradient(48% 46% at 86% 18%, rgba(${dScrim}, 0.14) 0%, rgba(${dScrim}, 0.54) 100%),
    linear-gradient(108deg, rgba(${dScrim}, 0.56) 0%, rgba(${dScrim}, 0.40) 56%, rgba(${dScrim}, 0.22) 100%) !important;
}
body.theme-light::before {
  background-color: ${l.chromeBg} !important;
}
`;
        }

        if (preset.agentAvatar) {
          const starUrl = buildGeminiStarSvgUrl(preset.agentAvatar.bgStops, preset.agentAvatar.iconStops);
          css += `
[data-testid="agent-response"] div[class~="px-2"][class~="py-1"]:has(> [data-markdown-root])::before {
  background-image: ${starUrl} !important;
}
`;
        }
      }

      if (savedWp) {
        css += `
html::before {
  background-image: url("${savedWp}") !important;
  background-size: cover !important;
  background-position: center !important;
}
body:not(.theme-light)::before {
  background-color: rgba(10, 14, 22, ${parseInt(dim) / 100}) !important;
  background-image: none !important;
}
body.theme-light::before {
  background-color: rgba(255, 255, 255, ${parseInt(dim) / 100}) !important;
  background-image: none !important;
}
`;
      }

      if (font && font.trim() && !/^(DEFAULT|NONE|off|false)$/i.test(font.trim())) {
        const cleanFont = font.trim().replace(/^["']|["']$/g, '');
        css += `
:root {
  --font-family: "${cleanFont}", ${DEFAULT_FONT_STACK} !important;
  --agy-font-family: "${cleanFont}", ${DEFAULT_FONT_STACK} !important;
}
body, input, textarea, select, button, [data-markdown-root] {
  font-family: "${cleanFont}", ${DEFAULT_FONT_STACK} !important;
}
`;
      } else {
        css += `
:root {
  --font-family: ${DEFAULT_FONT_STACK} !important;
  --agy-font-family: ${DEFAULT_FONT_STACK} !important;
}
body, input, textarea, select, button, [data-markdown-root] {
  font-family: ${DEFAULT_FONT_STACK} !important;
}
`;
      }

      style.textContent = css;

      const catEnabled = localStorage.getItem('antigravity_cat_enabled') !== 'false';
      const cat = document.getElementById('antigravity-cyber-cat');
      if (cat) cat.style.display = catEnabled ? 'block' : 'none';
    } catch (e) {
      console.error('[theme-studio] Runtime theme error:', e);
    }
  }

  // ==========================================================================
  // Quota Usage Helpers (pure & Node-testable)
  // ==========================================================================
  const QUOTA_CACHE_KEY = 'agy_quota_cache_v1';
  const QUOTA_ENABLED_KEY = 'agy_quota_enabled';

  function parseRelativeResetMs(text, nowMs = Date.now()) {
    if (text && typeof text === 'object' && !Array.isArray(text)) {
      if (text.seconds !== undefined && text.seconds !== null) {
        const sec = Number(text.seconds);
        if (Number.isFinite(sec) && sec >= 1e9 && sec <= 3e9) {
          return Math.round(sec * 1000);
        }
      }
      return null;
    }
    if (typeof text === 'number' && Number.isFinite(text)) {
      if (text > 1e12) return Math.round(text);
      if (text > 1e9) return Math.round(text * 1000);
      if (text > 0) return Math.round(nowMs + text * 1000);
      return null;
    }
    if (!text || typeof text !== 'string') return null;
    const s = text.trim();
    if (!s) return null;

    if (/^\d{4}-\d{2}-\d{2}T/.test(s)) {
      const parsed = Date.parse(s);
      return Number.isFinite(parsed) ? parsed : null;
    }

    let deltaMs = 0;
    let matchedUnit = false;
    const addMatches = (regex, factor) => {
      let m;
      while ((m = regex.exec(s)) !== null) {
        const v = parseFloat(m[1]);
        if (Number.isFinite(v) && v >= 0) {
          deltaMs += v * factor;
          matchedUnit = true;
        }
      }
    };

    addMatches(/(\d+(?:\.\d+)?)\s*(?:d|days?|ngày)(?![a-zA-Z])/gi, 86400000);
    addMatches(/(\d+(?:\.\d+)?)\s*(?:h|hrs?|hours?|giờ)(?![a-zA-Z])/gi, 3600000);
    addMatches(/(\d+(?:\.\d+)?)\s*(?:m(?!s\b|b\b|o\b)|mins?|minutes?|phút)(?![a-zA-Z])/gi, 60000);
    addMatches(/(\d+(?:\.\d+)?)\s*(?:s|secs?|seconds?|giây)(?![a-zA-Z])/gi, 1000);

    if (matchedUnit) {
      return deltaMs > 0 ? Math.round(nowMs + deltaMs) : nowMs;
    }

    const clockMatch = /\b([01]?\d|2[0-3]):([0-5]\d)(?:\s*(am|pm))?\b/i.exec(s);
    if (clockMatch) {
      let hh = parseInt(clockMatch[1], 10);
      const mm = parseInt(clockMatch[2], 10);
      const meridiem = clockMatch[3] ? clockMatch[3].toLowerCase() : '';
      if (meridiem === 'pm' && hh < 12) hh += 12;
      if (meridiem === 'am' && hh === 12) hh = 0;
      const d = new Date(nowMs);
      d.setHours(hh, mm, 0, 0);
      if (d.getTime() <= nowMs) {
        d.setDate(d.getDate() + 1);
      }
      return d.getTime();
    }

    return null;
  }

  function formatResetCountdown(resetAtMs, nowMs = Date.now(), compact = true) {
    if (resetAtMs === null || resetAtMs === undefined || typeof resetAtMs === 'boolean') return '';
    const num = Number(resetAtMs);
    if (!Number.isFinite(num)) return '';
    const diff = num - nowMs;
    if (diff <= 0) return 'Đã reset';
    if (diff < 60000) return '<1m';

    const totalMins = Math.floor(diff / 60000);
    const d = Math.floor(totalMins / 1440);
    const h = Math.floor((totalMins % 1440) / 60);
    const m = totalMins % 60;

    if (d > 0) {
      return h > 0 ? `${d}d ${h}h` : `${d}d`;
    }
    if (h > 0) {
      if (compact) return m > 0 ? `${h}h${m}m` : `${h}h`;
      return m > 0 ? `${h}h ${m}m` : `${h}h`;
    }
    return `${m}m`;
  }

  function formatResetClock(resetAtMs) {
    if (resetAtMs === null || resetAtMs === undefined || typeof resetAtMs === 'boolean') return '';
    const num = Number(resetAtMs);
    if (!Number.isFinite(num)) return '';
    const d = new Date(num);
    if (Number.isNaN(d.getTime())) return '';
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function getQuotaTier(pct) {
    if (pct === null || pct === undefined || typeof pct === 'boolean' || Number.isNaN(Number(pct))) {
      return {
        level: 'unknown',
        color: '#8A8980',
        bg: 'rgba(138, 137, 128, 0.14)',
        border: 'rgba(138, 137, 128, 0.28)'
      };
    }
    const n = Math.max(0, Math.min(100, Number(pct)));
    if (n >= 50) {
      return {
        level: 'good',
        color: '#98BB6C',
        bg: 'rgba(152, 187, 108, 0.14)',
        border: 'rgba(152, 187, 108, 0.34)'
      };
    }
    if (n >= 20) {
      return {
        level: 'warn',
        color: '#E6C384',
        bg: 'rgba(230, 195, 132, 0.15)',
        border: 'rgba(230, 195, 132, 0.36)'
      };
    }
    return {
      level: 'low',
      color: '#E46876',
      bg: 'rgba(228, 104, 118, 0.16)',
      border: 'rgba(228, 104, 118, 0.38)'
    };
  }

  function normalizeModelName(name) {
    return String(name || '')
      .toLowerCase()
      .replace(/\b(?:orchestrator|planning|fast|thinking|mode)\b/g, ' ')
      .replace(/[^a-z0-9]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function clampPct(val) {
    return Math.max(0, Math.min(100, Math.round(val)));
  }

  function toFiniteNum(val) {
    if (typeof val === 'number' && Number.isFinite(val)) return val;
    if (typeof val === 'string' && val.trim() !== '') {
      const n = Number(val.trim());
      if (Number.isFinite(n)) return n;
    }
    return null;
  }

  function readRemainingPctFromObj(obj) {
    if (!obj || typeof obj !== 'object') return null;
    const remFrac = toFiniteNum(obj.remainingFraction ?? obj.remaining_fraction ?? obj.fraction);
    if (remFrac !== null && remFrac >= 0 && remFrac <= 100) {
      return clampPct(remFrac <= 1 ? remFrac * 100 : remFrac);
    }
    const remPct = toFiniteNum(
      obj.remainingPercentage ?? obj.remaining_percentage ?? obj.remainingPercent ?? obj.remaining_percent ??
      obj.percentRemaining ?? obj.percent_remaining ?? obj.percentage
    );
    if (remPct !== null && remPct >= 0 && remPct <= 100) {
      return clampPct(remPct <= 1 && /fraction/i.test(JSON.stringify(Object.keys(obj))) ? remPct * 100 : remPct);
    }
    const usedFrac = toFiniteNum(obj.usedFraction ?? obj.used_fraction);
    if (usedFrac !== null && usedFrac >= 0 && usedFrac <= 100) {
      const ratio = usedFrac <= 1 ? usedFrac : usedFrac / 100;
      return clampPct((1 - ratio) * 100);
    }
    const usedPct = toFiniteNum(
      obj.usedPercentage ?? obj.used_percentage ?? obj.usedPercent ?? obj.used_percent ??
      obj.usagePercent ?? obj.usage_percent
    );
    if (usedPct !== null && usedPct >= 0 && usedPct <= 100) {
      return clampPct(100 - usedPct);
    }
    const remNum = toFiniteNum(obj.remaining);
    const totNum = toFiniteNum(obj.total);
    if (remNum !== null && totNum !== null && totNum > 0) {
      return clampPct((remNum / totNum) * 100);
    }
    const usedNum = toFiniteNum(obj.used);
    const limitNum = toFiniteNum(obj.limit);
    if (usedNum !== null && limitNum !== null && limitNum > 0) {
      return clampPct((1 - usedNum / limitNum) * 100);
    }
    return null;
  }

  function readResetMsFromObj(obj, nowMs) {
    if (!obj || typeof obj !== 'object') return null;
    const candidates = [
      obj.resetTime,
      obj.reset_time,
      obj.resetAt,
      obj.reset_at,
      obj.nextResetTime,
      obj.next_reset_time,
      obj.quotaResetTime,
      obj.quota_reset_time,
      obj.resetsIn,
      obj.resets_in
    ];
    for (const c of candidates) {
      const ms = parseRelativeResetMs(c, nowMs);
      if (ms !== null) return ms;
    }
    return null;
  }

  function extractQuotaFromPayload(payload, nowMs = Date.now()) {
    if (!payload || typeof payload !== 'object') return [];
    const seen = new WeakSet();
    const byKey = new Map();

    function pickModelLabel(obj, parentKey) {
      if (!obj || typeof obj !== 'object') return '';
      const alias = obj.modelOrAlias || obj.model_or_alias;
      const candidates = [
        obj.label,
        obj.displayName,
        obj.display_name,
        obj.modelName,
        obj.model_name,
        obj.title,
        obj.bucketName,
        obj.bucket_name,
        obj.groupName,
        obj.group_name,
        obj.quotaGroup,
        obj.quota_group,
        obj.category,
        obj.window,
        obj.name,
        alias && (alias.label || alias.displayName || alias.model || alias.alias),
        obj.id,
        obj.modelId,
        obj.model_id
      ];
      for (const c of candidates) {
        if (typeof c === 'string' && c.trim() && !/^(quota|quotaInfo|quota_info)$/i.test(c.trim())) {
          return c.trim();
        }
      }
      if (typeof parentKey === 'string' && parentKey.trim() && !/^\d+$/.test(parentKey.trim()) &&
        !/^(quotaInfo|quota_info|models|clientModelConfigs|modelConfigs|data|result|items)$/i.test(parentKey.trim())) {
        return parentKey.trim();
      }
      return '';
    }

    function pickModelId(obj, label) {
      const alias = obj.modelOrAlias || obj.model_or_alias;
      const rawId = (alias && (alias.model || alias.alias)) || obj.id || obj.modelId || obj.model_id || obj.modelName || obj.model_name || label;
      return String(rawId || label || '').trim();
    }

    function walk(node, depth, parentKey) {
      if (!node || typeof node !== 'object' || depth > 12) return;
      if (seen.has(node)) return;
      seen.add(node);

      if (Array.isArray(node)) {
        for (let i = 0; i < node.length; i++) {
          walk(node[i], depth + 1, String(i));
        }
        return;
      }

      const quotaObj = (node.quotaInfo && typeof node.quotaInfo === 'object')
        ? node.quotaInfo
        : ((node.quota_info && typeof node.quota_info === 'object') ? node.quota_info : null);

      const pct = quotaObj ? readRemainingPctFromObj(quotaObj) : readRemainingPctFromObj(node);
      if (pct !== null) {
        const label = pickModelLabel(node, parentKey);
        const norm = normalizeModelName(label);
        if (label && norm) {
          const resetAt = (quotaObj ? readResetMsFromObj(quotaObj, nowMs) : null) ?? readResetMsFromObj(node, nowMs);
          const id = pickModelId(node, label);
          const existing = byKey.get(norm);
          const nextEntry = {
            id,
            label,
            remainingPct: pct,
            resetAt,
            source: 'api',
            updatedAt: nowMs
          };
          if (!existing || (existing.resetAt === null && nextEntry.resetAt !== null)) {
            byKey.set(norm, nextEntry);
          }
        }
      }

      const keys = Object.keys(node);
      for (const k of keys) {
        if (k === 'quotaInfo' || k === 'quota_info') continue;
        const val = node[k];
        if (val && typeof val === 'object') {
          walk(val, depth + 1, k);
        }
      }
    }

    walk(payload, 0, '');
    return Array.from(byKey.values());
  }

  function extractQuotaFromDomText(items, nowMs = Date.now()) {
    if (!Array.isArray(items)) return [];
    const NOISE_RE = /Dim Scrim|Sidebar Opacity|Acrylic Blur|Theme Studio|Tùy biến Theme|Độ mờ|Độ trong suốt|Glassmorphism/i;
    const byKey = new Map();

    for (const item of items) {
      const rawText = typeof item === 'string' ? item : (item && item.text ? String(item.text) : '');
      const text = rawText.replace(/\r/g, '').trim();
      if (!text || text.length > 360 || NOISE_RE.test(text)) continue;

      let pct = null;
      const ariaPct = item && typeof item === 'object' ? item.ariaPercent : null;
      if (ariaPct !== null && ariaPct !== undefined && ariaPct !== '' && !Number.isNaN(Number(ariaPct))) {
        const parsed = Number(ariaPct);
        if (parsed >= 0 && parsed <= 100) pct = clampPct(parsed);
      }
      if (pct === null) {
        const usedMatch = /(?:^|[^0-9.])(\d{1,3}(?:\.\d+)?)\s*%\s*(?:used|đã dùng)\b/i.exec(text);
        const remMatch = /(?:^|[^0-9.])(\d{1,3}(?:\.\d+)?)\s*%\s*(?:left|remaining|còn lại)?/i.exec(text);
        if (usedMatch && !/remaining|left|còn lại/i.test(text)) {
          const v = parseFloat(usedMatch[1]);
          if (v <= 100) pct = clampPct(100 - v);
        } else if (remMatch) {
          const v = parseFloat(remMatch[1]);
          if (v <= 100) pct = clampPct(v);
        }
      }
      if (pct === null) continue;

      let resetAt = null;
      const resetSegment = /(?:resets?|làm mới|còn lại|reset in|reset at|sau)\s*[:\-]?\s*([^\n|•]+)/i.exec(text);
      if (resetSegment) {
        resetAt = parseRelativeResetMs(resetSegment[1], nowMs);
      }
      if (resetAt === null) {
        resetAt = parseRelativeResetMs(text, nowMs);
      }

      const lines = text.split(/\n+/).map(s => s.trim()).filter(Boolean);
      let label = '';
      for (const line of lines) {
        const cleaned = line
          .replace(/\d{1,3}(?:\.\d+)?\s*%.*$/i, '')
          .replace(/(?:resets?|làm mới|remaining|còn lại).*$/i, '')
          .replace(/[·•|:\-]+$/g, '')
          .trim();
        if (cleaned.length >= 2 && cleaned.length <= 80 && /[a-zA-Z]/.test(cleaned)) {
          label = cleaned;
          break;
        }
      }
      if (!label) continue;

      const norm = normalizeModelName(label);
      if (!norm) continue;
      if (!byKey.has(norm)) {
        byKey.set(norm, {
          id: norm.replace(/\s+/g, '-'),
          label,
          remainingPct: pct,
          resetAt,
          source: 'dom',
          updatedAt: nowMs
        });
      }
    }

    return Array.from(byKey.values());
  }

  function mergeQuotaEntries(existingList, incomingList) {
    const map = new Map();
    const applyList = (list) => {
      if (!Array.isArray(list)) return;
      for (const entry of list) {
        if (!entry || typeof entry !== 'object') continue;
        const norm = normalizeModelName(entry.label || entry.id);
        if (!norm) continue;
        const prev = map.get(norm);
        if (!prev) {
          map.set(norm, { ...entry });
          continue;
        }
        const incomingTs = Number(entry.updatedAt || 0);
        const prevTs = Number(prev.updatedAt || 0);
        if (incomingTs >= prevTs) {
          map.set(norm, {
            ...prev,
            ...entry,
            label: (entry.label && String(entry.label).trim()) ? entry.label : prev.label,
            resetAt: entry.resetAt !== null && entry.resetAt !== undefined ? entry.resetAt : prev.resetAt
          });
        } else if ((prev.resetAt === null || prev.resetAt === undefined) && entry.resetAt != null) {
          map.set(norm, { ...prev, resetAt: entry.resetAt });
        }
      }
    };
    applyList(existingList);
    applyList(incomingList);
    return Array.from(map.values());
  }

  function findMatchingModelQuota(models, activeModelLabel) {
    if (!Array.isArray(models) || models.length === 0) return null;
    const target = normalizeModelName(activeModelLabel);
    if (!target) return { entry: models[0], matched: false };

    for (const m of models) {
      if (normalizeModelName(m.label) === target || normalizeModelName(m.id) === target) {
        return { entry: m, matched: true };
      }
    }

    for (const m of models) {
      const mNorm = normalizeModelName(m.label || m.id);
      if (mNorm && (mNorm.includes(target) || target.includes(mNorm))) {
        return { entry: m, matched: true };
      }
    }

    const targetTokens = target.split(' ').filter(Boolean);
    let bestEntry = null;
    let bestScore = 0;
    for (const m of models) {
      const mTokens = normalizeModelName(m.label || m.id).split(' ').filter(Boolean);
      if (mTokens.length === 0) continue;
      const mSet = new Set(mTokens);
      let overlap = 0;
      for (const t of targetTokens) {
        if (mSet.has(t)) overlap++;
      }
      const score = overlap / Math.max(targetTokens.length, mTokens.length);
      if (score >= 0.5 && score > bestScore) {
        bestScore = score;
        bestEntry = m;
      }
    }

    if (bestEntry) return { entry: bestEntry, matched: true };
    return { entry: models[0], matched: false };
  }

  const MODEL_BUTTON_RE = /gemini|claude|gpt|sonnet|opus|haiku|neon|flash|pro|orchestrator|o1|o3|o4|llama|qwen|mistral|grok|deepseek/i;
  const RIGHT_MODE_BUTTON_RE = /\b(?:Auto|Ask|Plan|Manual|Review|Agent|Safe|Tự động)\b/i;

  function selectComposerButtonPair(buttonDescriptors, inputRect) {
    if (!Array.isArray(buttonDescriptors) || buttonDescriptors.length < 2) return null;
    const valid = buttonDescriptors.filter((b) =>
      b && b.rect && b.rect.width > 0 && b.rect.height > 0 && b.rect.top > 50 && b.rect.height <= 56
    );
    if (valid.length < 2) return null;

    const nearInput = (b) => {
      if (!inputRect) return false;
      return b.rect.top >= inputRect.top - 12 &&
        b.rect.top <= inputRect.bottom + 110 &&
        b.rect.left >= inputRect.left - 48 &&
        b.rect.right <= inputRect.right + 48;
    };

    const modelCandidates = valid.filter((b) => {
      const txt = String(b.text || '').trim();
      return txt.length >= 3 && txt.length <= 80 && MODEL_BUTTON_RE.test(txt);
    });

    let modelBtn = null;
    if (modelCandidates.length > 0) {
      modelCandidates.sort((a, b) => {
        const aNear = nearInput(a) ? 1 : 0;
        const bNear = nearInput(b) ? 1 : 0;
        if (aNear !== bNear) return bNear - aNear;
        return b.rect.bottom - a.rect.bottom;
      });
      modelBtn = modelCandidates[0];
    } else if (inputRect) {
      const rowButtons = valid.filter((b) => nearInput(b) && String(b.text || '').trim().length >= 2);
      rowButtons.sort((a, b) => a.rect.left - b.rect.left);
      modelBtn = rowButtons[0] || null;
    }

    if (!modelBtn) return null;

    const mCenterY = modelBtn.rect.top + modelBtn.rect.height / 2;
    const rightCandidates = valid
      .filter((b) => {
        if (b === modelBtn) return false;
        const cy = b.rect.top + b.rect.height / 2;
        return Math.abs(cy - mCenterY) <= 24 && b.rect.left >= modelBtn.rect.right - 2;
      })
      .sort((a, b) => a.rect.left - b.rect.left);

    if (rightCandidates.length === 0) return null;

    const modeBtn = rightCandidates.find((b) => RIGHT_MODE_BUTTON_RE.test(String(b.text || '')));
    const gappedBtn = rightCandidates.find((b) => (b.rect.left - modelBtn.rect.right) >= 24);
    const rightBtn = modeBtn || gappedBtn || rightCandidates[rightCandidates.length - 1];

    return { modelBtn, rightBtn };
  }

  function classifyQuotaBucket(entry) {
    const text = `${(entry && entry.label) || ''} ${(entry && entry.id) || ''}`.trim();
    if (/\b(?:five\s*hour|5\s*h(?:our|r)?s?|5\s*giờ)\b/i.test(text)) {
      return { priority: 0, key: 'five_hour', shortLabel: '5h' };
    }
    if (/\b(?:weekly|week|7\s*d(?:ays?)?|tuần)\b/i.test(text)) {
      return { priority: 1, key: 'weekly', shortLabel: 'Wk' };
    }
    if (/\b(?:claude|gpt|chatgpt|openai|anthropic)\b/i.test(text)) {
      return { priority: 2, key: 'claude_gpt', shortLabel: 'C/G' };
    }
    const rawLabel = String((entry && (entry.label || entry.id)) || 'Quota').trim();
    const words = rawLabel.split(/\s+/).filter(Boolean);
    let shortLabel = words.slice(0, 2).join(' ');
    if (shortLabel.length > 10) shortLabel = words[0].slice(0, 10);
    return { priority: 3, key: 'other', shortLabel: shortLabel || 'Quota' };
  }

  function orderQuotaEntries(models) {
    if (!Array.isArray(models) || models.length === 0) return [];
    return models
      .map((entry, idx) => ({ entry, idx, priority: classifyQuotaBucket(entry).priority }))
      .sort((a, b) => (a.priority !== b.priority ? a.priority - b.priority : a.idx - b.idx))
      .map((item) => item.entry);
  }

  function estimateSegmentWidthPx(shortLabel, pct, resetText, includeReset) {
    const pctStr = pct !== null && pct !== undefined ? `${pct}%` : '--';
    const text = includeReset && resetText
      ? `${shortLabel} ${pctStr} · ${resetText}`
      : `${shortLabel} ${pctStr}`;
    return Math.ceil(text.length * 6.5 + 10);
  }

  function selectBarQuotaSegments(models, availableWidthPx, nowMs = Date.now()) {
    const ordered = orderQuotaEntries(models).slice(0, 3);
    if (ordered.length === 0) return [];

    const maxW = (typeof availableWidthPx === 'number' && Number.isFinite(availableWidthPx) && availableWidthPx > 0)
      ? availableWidthPx
      : 360;
    const BASE_OVERHEAD = 16;
    const DIVIDER_W = 13;

    const prepared = ordered.map((entry) => {
      const bucket = classifyQuotaBucket(entry);
      const pct = typeof entry.remainingPct === 'number' ? entry.remainingPct : null;
      const tier = getQuotaTier(pct);
      const resetText = formatResetCountdown(entry.resetAt, nowMs, true);
      return {
        entry,
        shortLabel: bucket.shortLabel,
        pct,
        resetText,
        tier,
        fullW: estimateSegmentWidthPx(bucket.shortLabel, pct, resetText, Boolean(resetText)),
        compactW: estimateSegmentWidthPx(bucket.shortLabel, pct, '', false)
      };
    });

    const segments = [];
    let usedW = BASE_OVERHEAD;

    const first = prepared[0];
    const firstFullFits = usedW + first.fullW <= maxW;
    const firstShowReset = Boolean(first.resetText) && firstFullFits;
    segments.push({
      entry: first.entry,
      shortLabel: first.shortLabel,
      pct: first.pct,
      resetText: first.resetText,
      showReset: firstShowReset,
      tier: first.tier
    });
    usedW += firstShowReset ? first.fullW : first.compactW;

    for (let i = 1; i < prepared.length; i++) {
      const item = prepared[i];
      if (item.resetText && (usedW + DIVIDER_W + item.fullW <= maxW)) {
        segments.push({
          entry: item.entry,
          shortLabel: item.shortLabel,
          pct: item.pct,
          resetText: item.resetText,
          showReset: true,
          tier: item.tier
        });
        usedW += DIVIDER_W + item.fullW;
      } else if (usedW + DIVIDER_W + item.compactW <= maxW) {
        segments.push({
          entry: item.entry,
          shortLabel: item.shortLabel,
          pct: item.pct,
          resetText: item.resetText,
          showReset: false,
          tier: item.tier
        });
        usedW += DIVIDER_W + item.compactW;
      } else {
        break;
      }
    }

    return segments;
  }

  // ==========================================================================
  // Connect-RPC / Framed JSON / Protobuf Wire Decoders (zero dependencies)
  // ==========================================================================
  function unwrapRpcFrames(bytes) {
    if (!bytes) return [];
    const u8 = bytes instanceof Uint8Array
      ? bytes
      : (bytes instanceof ArrayBuffer ? new Uint8Array(bytes) : null);
    if (!u8 || u8.length === 0) return [];

    if (u8.length >= 5) {
      const firstFlag = u8[0];
      if (firstFlag === 0 || firstFlag === 1 || firstFlag === 2 || firstFlag === 0x80) {
        let offset = 0;
        const frames = [];
        let valid = true;
        while (offset < u8.length) {
          if (offset + 5 > u8.length) {
            valid = false;
            break;
          }
          const flag = u8[offset];
          if (flag !== 0 && flag !== 1 && flag !== 2 && flag !== 0x80) {
            valid = false;
            break;
          }
          const len = ((u8[offset + 1] << 24) | (u8[offset + 2] << 16) | (u8[offset + 3] << 8) | u8[offset + 4]) >>> 0;
          if (len === 0 || offset + 5 + len > u8.length) {
            valid = false;
            break;
          }
          if (flag === 0) {
            frames.push(u8.subarray(offset + 5, offset + 5 + len));
          }
          offset += 5 + len;
        }
        if (valid && offset === u8.length && frames.length > 0) {
          return frames;
        }
      }
    }

    return [u8];
  }

  function extractJsonObjectsFromText(text) {
    if (!text || typeof text !== 'string') return [];
    const trimmed = text.trim();
    if (!trimmed) return [];

    if ((trimmed.startsWith('{') && trimmed.endsWith('}')) ||
        (trimmed.startsWith('[') && trimmed.endsWith(']'))) {
      try {
        const parsed = JSON.parse(trimmed);
        if (parsed && typeof parsed === 'object') return [parsed];
      } catch (_) {}
    }

    const results = [];
    let depth = 0;
    let start = -1;
    let openChar = '';
    let closeChar = '';
    let inString = false;
    let escaped = false;

    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inString) {
        if (escaped) {
          escaped = false;
        } else if (ch === '\\') {
          escaped = true;
        } else if (ch === '"') {
          inString = false;
        }
        continue;
      }

      if (ch === '"' && depth > 0) {
        inString = true;
        continue;
      }

      if (depth === 0) {
        if (ch === '{' || ch === '[') {
          openChar = ch;
          closeChar = ch === '{' ? '}' : ']';
          depth = 1;
          start = i;
        }
      } else {
        if (ch === openChar) {
          depth++;
        } else if (ch === closeChar) {
          depth--;
          if (depth === 0 && start !== -1) {
            const candidate = text.slice(start, i + 1);
            if (candidate.length >= 2) {
              try {
                const parsed = JSON.parse(candidate);
                if (parsed && typeof parsed === 'object') {
                  results.push(parsed);
                }
              } catch (_) {}
            }
            start = -1;
          }
        }
      }
    }

    return results;
  }

  function decodeUtf8Bytes(u8) {
    try {
      if (typeof TextDecoder !== 'undefined') {
        return new TextDecoder('utf-8', { fatal: false }).decode(u8);
      }
      if (typeof Buffer !== 'undefined') {
        return Buffer.from(u8.buffer, u8.byteOffset, u8.byteLength).toString('utf8');
      }
    } catch (_) {}
    let out = '';
    for (let i = 0; i < u8.length; i++) {
      out += String.fromCharCode(u8[i]);
    }
    return out;
  }

  function readProtoVarint(u8, pos) {
    let value = 0;
    let factor = 1;
    let i = pos;
    for (let count = 0; count < 10; count++) {
      if (i >= u8.length) return null;
      const b = u8[i++];
      value += (b & 0x7f) * factor;
      if ((b & 0x80) === 0) {
        return { value, next: i };
      }
      factor *= 128;
    }
    return null;
  }

  function isPrintableProtoText(str) {
    if (!str || str.length < 2) return false;
    if (str.includes('\uFFFD')) return false;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      if (c < 0x20 && c !== 0x09 && c !== 0x0a && c !== 0x0d) return false;
    }
    return true;
  }

  function decodeProtoMessage(u8, depth = 0) {
    if (!u8 || u8.length === 0 || depth > 8) return null;
    const fields = [];
    let pos = 0;
    const view = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);

    while (pos < u8.length) {
      const tagRes = readProtoVarint(u8, pos);
      if (!tagRes) return null;
      const tag = tagRes.value;
      pos = tagRes.next;
      const wireType = tag & 7;
      const fieldNo = Math.floor(tag / 8);
      if (fieldNo <= 0 || fieldNo > 536870911) return null;

      if (wireType === 0) {
        const valRes = readProtoVarint(u8, pos);
        if (!valRes) return null;
        pos = valRes.next;
        fields.push({ fieldNo, wireType, value: valRes.value });
      } else if (wireType === 1) {
        if (pos + 8 > u8.length) return null;
        const f64 = view.getFloat64(pos, true);
        pos += 8;
        fields.push({ fieldNo, wireType, value: f64 });
      } else if (wireType === 2) {
        const lenRes = readProtoVarint(u8, pos);
        if (!lenRes || lenRes.value < 0 || pos + (lenRes.next - pos) + lenRes.value > u8.length) {
          return null;
        }
        pos = lenRes.next;
        const sub = u8.subarray(pos, pos + lenRes.value);
        pos += lenRes.value;
        const text = (sub.length >= 2 && sub.length <= 256) ? decodeUtf8Bytes(sub) : '';
        const strVal = (text && isPrintableProtoText(text)) ? text : null;
        const subMsg = (depth < 8 && sub.length >= 2) ? decodeProtoMessage(sub, depth + 1) : null;
        fields.push({ fieldNo, wireType, bytes: sub, strVal, subMsg });
      } else if (wireType === 5) {
        if (pos + 4 > u8.length) return null;
        const f32 = view.getFloat32(pos, true);
        pos += 4;
        fields.push({ fieldNo, wireType, value: f32 });
      } else {
        return null;
      }
    }

    return fields;
  }

  function readProtoTimestampMs(fields) {
    if (!Array.isArray(fields) || fields.length === 0 || fields.length > 2) return null;
    const f1 = fields.find(f => f.fieldNo === 1 && f.wireType === 0);
    if (!f1 || f1.value < 1700000000 || f1.value > 2200000000) return null;
    const otherOk = fields.every(f => f.fieldNo === 1 || (f.fieldNo === 2 && f.wireType === 0 && f.value >= 0 && f.value < 1000000000));
    return otherOk ? Math.round(f1.value * 1000) : null;
  }

  const PROTO_QUOTA_LABEL_RE = /(?:five\s*hour|5\s*h(?:our|r)?s?|5\s*giờ|weekly|week|tuần|claude|gpt|chatgpt|gemini|sonnet|opus|haiku|flash|neon|pro|limit)/i;

  function findProtoNodeLabel(fields) {
    if (!Array.isArray(fields)) return '';
    for (const f of fields) {
      if (f.wireType !== 2 || !f.strVal) continue;
      const s = f.strVal.trim();
      if (s.length < 3 || s.length > 80) continue;
      if (/^https?:\/\/|^\d{4}-\d{2}-\d{2}T|[\/\\]/.test(s)) continue;
      if (PROTO_QUOTA_LABEL_RE.test(s)) return s;
    }
    return '';
  }

  function readProtoNodeFractionAndReset(fields, nowMs, depth = 0) {
    let pct = null;
    let resetAt = null;
    let timestampFound = false;

    for (const f of fields) {
      if ((f.wireType === 5 || f.wireType === 1) && typeof f.value === 'number' && Number.isFinite(f.value)) {
        if (f.value === 0 || (f.value >= 0.005 && f.value <= 1.0)) {
          if (pct === null) pct = clampPct(f.value * 100);
        }
      } else if (f.wireType === 2) {
        if (f.strVal && /^\d{4}-\d{2}-\d{2}T/.test(f.strVal.trim())) {
          const parsedIso = parseRelativeResetMs(f.strVal.trim(), nowMs);
          if (parsedIso !== null) {
            resetAt = parsedIso;
            timestampFound = true;
          }
        }
        if (f.subMsg) {
          const ts = readProtoTimestampMs(f.subMsg);
          if (ts !== null) {
            resetAt = ts;
            timestampFound = true;
          } else if (depth < 2 && !findProtoNodeLabel(f.subMsg)) {
            const subRes = readProtoNodeFractionAndReset(f.subMsg, nowMs, depth + 1);
            if (pct === null && subRes.pct !== null) pct = subRes.pct;
            if (resetAt === null && subRes.resetAt !== null) resetAt = subRes.resetAt;
            if (subRes.timestampFound) timestampFound = true;
          }
        }
      }
    }

    if (pct === null && timestampFound) {
      for (const f of fields) {
        if (f.wireType === 0 && f.value >= 0 && f.value <= 100) {
          pct = clampPct(f.value);
          break;
        }
      }
    }

    return { pct, resetAt, timestampFound };
  }

  function extractQuotaFromProtoBytes(bytes, nowMs = Date.now()) {
    const frames = unwrapRpcFrames(bytes);
    if (frames.length === 0) return [];
    const byKey = new Map();

    function walkProto(fields) {
      if (!Array.isArray(fields)) return;
      const label = findProtoNodeLabel(fields);
      if (label) {
        const norm = normalizeModelName(label);
        if (norm) {
          const { pct, resetAt } = readProtoNodeFractionAndReset(fields, nowMs, 0);
          if (pct !== null) {
            const prev = byKey.get(norm);
            const nextEntry = {
              id: norm.replace(/\s+/g, '-'),
              label,
              remainingPct: pct,
              resetAt,
              source: 'proto',
              updatedAt: nowMs
            };
            if (!prev || (prev.resetAt === null && nextEntry.resetAt !== null)) {
              byKey.set(norm, nextEntry);
            }
          }
        }
      }

      for (const f of fields) {
        if (f.wireType === 2 && f.subMsg) {
          walkProto(f.subMsg);
        }
      }
    }

    for (const frame of frames) {
      const decoded = decodeProtoMessage(frame, 0);
      if (decoded) walkProto(decoded);
    }

    return Array.from(byKey.values());
  }

  if (!IS_BROWSER && typeof module !== 'undefined' && module.exports) {
    module.exports = {
      PRESETS,
      hexToRgb,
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
      extractQuotaFromProtoBytes
    };
    return;
  }

  // ==========================================================================
  // Runtime Quota Collector, Composer HUD & Hover Popover
  // ==========================================================================
  let quotaState = { models: [], updatedAt: 0 };
  let quotaHooksInstalled = false;
  let refreshQuotaUiFn = null;
  let lastQuotaSource = '';
  let replayRequest = null;
  let isRefreshingQuota = false;
  let lastRefreshAttemptAt = 0;
  let rawFetchFn = (IS_BROWSER && typeof window.fetch === 'function') ? window.fetch.bind(window) : null;

  function loadQuotaCache() {
    try {
      const raw = localStorage.getItem(QUOTA_CACHE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.models)) {
        quotaState = {
          models: parsed.models,
          updatedAt: Number(parsed.updatedAt || Date.now())
        };
      }
    } catch (_) {}
  }

  function saveQuotaCache() {
    try {
      localStorage.setItem(QUOTA_CACHE_KEY, JSON.stringify(quotaState));
    } catch (_) {}
  }

  function ingestQuotaModels(entries, sourceLabel) {
    if (!Array.isArray(entries) || entries.length === 0) return 0;
    if (sourceLabel) lastQuotaSource = sourceLabel;
    quotaState = {
      models: mergeQuotaEntries(quotaState.models, entries),
      updatedAt: Date.now()
    };
    saveQuotaCache();
    if (typeof refreshQuotaUiFn === 'function') {
      refreshQuotaUiFn();
    }
    return entries.length;
  }

  function tryParseQuotaText(text, sourceLabel = 'text') {
    if (!text || typeof text !== 'string' || text.length < 10 || text.length > 2000000) return 0;
    if (!/quota|remaining|reset|five\s*hour|weekly|claude|clientModelConfigs|modelConfigs|limit/i.test(text)) {
      return 0;
    }
    const objs = extractJsonObjectsFromText(text);
    let total = 0;
    const now = Date.now();
    for (const obj of objs) {
      const extracted = extractQuotaFromPayload(obj, now);
      if (extracted.length > 0) {
        total += ingestQuotaModels(extracted, sourceLabel);
      }
    }
    return total;
  }

  function tryParseQuotaBytes(bytes, sourceLabel = 'bytes') {
    if (!bytes) return 0;
    const u8 = bytes instanceof Uint8Array
      ? bytes
      : (bytes instanceof ArrayBuffer ? new Uint8Array(bytes) : null);
    if (!u8 || u8.byteLength < 6 || u8.byteLength > 2000000) return 0;

    const frames = unwrapRpcFrames(u8);
    let total = 0;
    for (const frame of frames) {
      const text = decodeUtf8Bytes(frame);
      if (text) {
        total += tryParseQuotaText(text, sourceLabel + '-json');
      }
    }
    if (total > 0) return total;

    const protoEntries = extractQuotaFromProtoBytes(u8, Date.now());
    if (protoEntries.length > 0) {
      return ingestQuotaModels(protoEntries, sourceLabel + '-proto');
    }
    return 0;
  }

  function snapshotHeaders(headersObj) {
    const out = {};
    if (!headersObj) return out;
    try {
      if (typeof headersObj.forEach === 'function') {
        headersObj.forEach((v, k) => { out[k] = v; });
      } else if (Array.isArray(headersObj)) {
        for (const pair of headersObj) {
          if (Array.isArray(pair) && pair.length >= 2) out[pair[0]] = pair[1];
        }
      } else if (typeof headersObj === 'object') {
        for (const k of Object.keys(headersObj)) {
          out[k] = headersObj[k];
        }
      }
    } catch (_) {}
    return out;
  }

  function captureFetchRequestMeta(input, init) {
    try {
      let url = '';
      let method = 'GET';
      let headers = {};
      let body = null;

      if (typeof input === 'string') {
        url = input;
      } else if (input && typeof input === 'object') {
        url = input.url || '';
        method = input.method || 'GET';
        if (input.headers) headers = snapshotHeaders(input.headers);
      }
      if (init && typeof init === 'object') {
        if (init.method) method = init.method;
        if (init.headers) headers = { ...headers, ...snapshotHeaders(init.headers) };
        if (init.body !== undefined) {
          if (typeof init.body === 'string') {
            body = init.body;
          } else if (init.body instanceof Uint8Array) {
            body = init.body.slice(0);
          } else if (init.body instanceof ArrayBuffer) {
            body = new Uint8Array(init.body.slice(0));
          } else {
            return null;
          }
        }
      }
      if (!url || /^(?:data|blob):/i.test(url)) return null;
      return { type: 'fetch', url, method: String(method).toUpperCase(), headers, body };
    } catch (_) {
      return null;
    }
  }

  function updateRefreshSpinner(spinning) {
    const btn = document.getElementById('agy-qp-refresh-btn');
    if (btn) {
      btn.classList.toggle('is-spinning', Boolean(spinning));
    }
  }

  async function triggerBackgroundQuotaRefresh(force = false) {
    if (!IS_BROWSER || !replayRequest || isRefreshingQuota) return false;
    const now = Date.now();
    if (!force && (now - lastRefreshAttemptAt) < 8000) return false;
    if (typeof rawFetchFn !== 'function') return false;

    isRefreshingQuota = true;
    lastRefreshAttemptAt = now;
    updateRefreshSpinner(true);
    try {
      const init = {
        method: replayRequest.method || 'GET',
        headers: replayRequest.headers || {},
        credentials: 'include'
      };
      if (replayRequest.body !== null && replayRequest.body !== undefined &&
        init.method !== 'GET' && init.method !== 'HEAD') {
        init.body = replayRequest.body instanceof Uint8Array
          ? replayRequest.body.slice(0)
          : replayRequest.body;
      }
      const res = await rawFetchFn(replayRequest.url, init);
      if (!res || !res.ok) return false;
      const buf = await res.arrayBuffer();
      const count = tryParseQuotaBytes(new Uint8Array(buf), 'auto-refresh');
      return count > 0;
    } catch (_) {
      return false;
    } finally {
      isRefreshingQuota = false;
      updateRefreshSpinner(false);
    }
  }

  function installQuotaFetchHook() {
    if (!IS_BROWSER || window.__agy_quota_fetch_hooked) return;
    window.__agy_quota_fetch_hooked = true;
    loadQuotaCache();

    if (typeof window.fetch === 'function') {
      const origFetch = window.fetch;
      rawFetchFn = origFetch.bind(window);
      window.fetch = function (input, init) {
        const reqSnap = captureFetchRequestMeta(input, init);
        const promise = origFetch.apply(this, arguments);
        try {
          promise.then((res) => {
            if (!res || !res.ok) return;
            const lenHeader = res.headers && res.headers.get('content-length');
            if (lenHeader && Number(lenHeader) > 2000000) return;
            const ct = (res.headers && res.headers.get('content-type')) || '';
            if (/^(?:image|audio|video|font)\//i.test(ct)) return;
            res.clone().arrayBuffer().then((buf) => {
              const count = tryParseQuotaBytes(new Uint8Array(buf), 'fetch');
              if (count > 0 && reqSnap) {
                replayRequest = reqSnap;
              }
            }).catch(() => {});
          }).catch(() => {});
        } catch (_) {}
        return promise;
      };
    }

    if (typeof XMLHttpRequest !== 'undefined' && XMLHttpRequest.prototype) {
      const origOpen = XMLHttpRequest.prototype.open;
      const origSetHeader = XMLHttpRequest.prototype.setRequestHeader;
      const origSend = XMLHttpRequest.prototype.send;

      XMLHttpRequest.prototype.open = function (method, url) {
        try {
          this.__agyReqMeta = { type: 'fetch', method: String(method || 'GET').toUpperCase(), url: String(url || ''), headers: {}, body: null };
        } catch (_) {}
        return origOpen.apply(this, arguments);
      };

      XMLHttpRequest.prototype.setRequestHeader = function (name, value) {
        try {
          if (this.__agyReqMeta && name) {
            this.__agyReqMeta.headers[name] = value;
          }
        } catch (_) {}
        return origSetHeader.apply(this, arguments);
      };

      XMLHttpRequest.prototype.send = function (bodyArg) {
        try {
          if (this.__agyReqMeta) {
            if (typeof bodyArg === 'string') {
              this.__agyReqMeta.body = bodyArg;
            } else if (bodyArg instanceof Uint8Array) {
              this.__agyReqMeta.body = bodyArg.slice(0);
            } else if (bodyArg instanceof ArrayBuffer) {
              this.__agyReqMeta.body = new Uint8Array(bodyArg.slice(0));
            }
          }
          this.addEventListener('load', () => {
            try {
              if (this.status < 200 || this.status >= 300) return;
              let count = 0;
              if ((this.responseType === '' || this.responseType === 'text') &&
                typeof this.responseText === 'string') {
                count = tryParseQuotaText(this.responseText, 'xhr');
              } else if (this.responseType === 'arraybuffer' && this.response instanceof ArrayBuffer) {
                count = tryParseQuotaBytes(new Uint8Array(this.response.slice(0)), 'xhr');
              }
              if (count > 0 && this.__agyReqMeta && this.__agyReqMeta.url && !/^(?:data|blob):/i.test(this.__agyReqMeta.url)) {
                replayRequest = this.__agyReqMeta;
              }
            } catch (_) {}
          });
        } catch (_) {}
        return origSend.apply(this, arguments);
      };
    }

    if (typeof Response !== 'undefined' && Response.prototype && !window.__agy_quota_resp_hooked) {
      window.__agy_quota_resp_hooked = true;
      const origJson = Response.prototype.json;
      const origText = Response.prototype.text;
      const origArrayBuffer = Response.prototype.arrayBuffer;

      Response.prototype.json = function () {
        return origJson.apply(this, arguments).then((data) => {
          try {
            if (data && typeof data === 'object') {
              setTimeout(() => {
                try {
                  const extracted = extractQuotaFromPayload(data, Date.now());
                  if (extracted.length > 0) ingestQuotaModels(extracted, 'response-json');
                } catch (_) {}
              }, 0);
            }
          } catch (_) {}
          return data;
        });
      };

      Response.prototype.text = function () {
        return origText.apply(this, arguments).then((txt) => {
          try {
            if (typeof txt === 'string' && txt.length >= 10 && txt.length <= 2000000) {
              setTimeout(() => { try { tryParseQuotaText(txt, 'response-text'); } catch (_) {} }, 0);
            }
          } catch (_) {}
          return txt;
        });
      };

      Response.prototype.arrayBuffer = function () {
        return origArrayBuffer.apply(this, arguments).then((buf) => {
          try {
            if (buf && buf.byteLength > 8 && buf.byteLength <= 2000000) {
              const copy = buf.slice(0);
              setTimeout(() => { try { tryParseQuotaBytes(new Uint8Array(copy), 'response-proto'); } catch (_) {} }, 0);
            }
          } catch (_) {}
          return buf;
        });
      };
    }

    if (typeof window.WebSocket === 'function' && !window.__agy_quota_ws_hooked) {
      window.__agy_quota_ws_hooked = true;
      const OrigWS = window.WebSocket;
      const WrappedWS = function (url, protocols) {
        const ws = protocols !== undefined ? new OrigWS(url, protocols) : new OrigWS(url);
        try {
          ws.addEventListener('message', (ev) => {
            try {
              const d = ev && ev.data;
              if (typeof d === 'string') {
                tryParseQuotaText(d, 'ws-text');
              } else if (d instanceof ArrayBuffer && d.byteLength > 8 && d.byteLength <= 2000000) {
                tryParseQuotaBytes(new Uint8Array(d.slice(0)), 'ws-proto');
              }
            } catch (_) {}
          });
        } catch (_) {}
        return ws;
      };
      WrappedWS.prototype = OrigWS.prototype;
      Object.setPrototypeOf(WrappedWS, OrigWS);
      window.WebSocket = WrappedWS;
    }
  }

  applyRuntimeTheme();
  installQuotaFetchHook();

  function runWhenAppReady() {
    let attempts = 0;
    const checkApp = setInterval(() => {
      attempts++;
      const appRoot = document.querySelector('[data-testid="conversation-list-sidebar"], [data-testid="composer"], div[role="navigation"]');
      if (appRoot) {
        clearInterval(checkApp);
        setTimeout(() => {
          setupLocalization();
          setupSettingsCustomizer();
          setupQuotaWidget();
        }, 500);
      } else if (attempts > 50) {
        clearInterval(checkApp);
      }
    }, 300);
  }

  function setupLocalization() {
    const VI_DICT = {
      "New Conversation": "Cuộc trò chuyện mới",
      "Automations": "Tự động hóa",
      "Customizations": "Tùy chỉnh",
      "Projects": "Dự án",
      "Conversations": "Trò chuyện",
      "Settings": "Cài đặt",
      "Give Feedback": "Gửi phản hồi",
      "Show All": "Hiện tất cả",
      "Not in Project": "Ngoài dự án",
      "No conversations yet": "Chưa có cuộc trò chuyện",
      "General": "Cài đặt chung",
      "Application": "Ứng dụng",
      "Appearance": "Giao diện",
      "Shortcuts": "Phím tắt",
      "Notifications": "Thông báo",
      "Models": "Mô hình AI",
      "Browser": "Trình duyệt",
      "Interface Layout": "Bố cục giao diện",
      "Knowledge Work": "Công việc văn phòng",
      "Software Engineering": "Kỹ thuật phần mềm",
      "Global Permissions": "Quyền hạn toàn cục",
      "Permission Preset": "Mức quyền hạn",
      "Tool Permissions": "Quyền công cụ",
      "Network Access Rules": "Quy tắc mạng",
      "Execution": "Thực thi",
      "Queued Messages": "Tin nhắn hàng đợi",
      "Send Immediately": "Gửi ngay",
      "Queue": "Xếp hàng",
      "Open IDE": "Mở IDE",
      "Review": "Xem lại",
      "Working": "Đang xử lý",
      "Working...": "Đang xử lý...",
      "Thinking": "Đang suy nghĩ",
      "Thinking...": "Đang suy nghĩ..."
    };

    function translateStaticUI() {
      if (localStorage.getItem('agy_vietnamese_enabled') === 'false') return;

      document.querySelectorAll('textarea[placeholder], input[placeholder]').forEach(input => {
        if (input.placeholder && input.placeholder.includes('Ask anything')) {
          input.placeholder = 'Hỏi bất kỳ điều gì, @ để gắn thẻ, / cho hành động';
        }
      });

      document.querySelectorAll('[data-placeholder]').forEach(el => {
        const dp = el.getAttribute('data-placeholder');
        if (dp && dp.includes('Ask anything')) {
          el.setAttribute('data-placeholder', 'Hỏi bất kỳ điều gì, @ để gắn thẻ, / cho hành động');
        }
      });

      const elements = document.querySelectorAll(
        '[data-testid="conversation-list-sidebar"] span, [data-testid="conversation-list-sidebar"] div, [data-testid="conversation-list-sidebar"] button, ' +
        'div[role="navigation"] span, div[role="navigation"] div, div[role="navigation"] button, ' +
        '[role="dialog"] span, [role="dialog"] div, [role="dialog"] button, [role="dialog"] h2, [role="dialog"] h3, ' +
        '[data-main-content-header] span, [data-main-content-body] span'
      );
      elements.forEach(el => {
        if (el.children.length > 0) return;
        if (el.closest('.monaco-editor, pre, code, .xterm, [data-markdown-root]')) return;
        const txt = el.textContent ? el.textContent.trim() : '';
        if (!txt) return;
        if (VI_DICT[txt]) {
          el.textContent = VI_DICT[txt];
        } else if (/^Ask anything, @ to mention/i.test(txt)) {
          el.textContent = 'Hỏi bất kỳ điều gì, @ để gắn thẻ, / cho hành động';
        } else if (/Hey .+, what should we build today\?/i.test(txt)) {
          const match = txt.match(/Hey (.+), what should we build today\?/i);
          const name = match ? match[1] : 'bạn';
          el.textContent = 'Chào ' + name + ', hôm nay chúng ta sẽ cùng tạo nên điều gì?';
        }
      });
    }

    translateStaticUI();
    setInterval(translateStaticUI, 1500);
  }

  function setupSettingsCustomizer() {
    function injectTab() {
      const dialog = document.querySelector('[role="dialog"]');
      if (!dialog) return;

      if (dialog.querySelector('#agy-theme-studio-tab')) return;

      const buttons = Array.from(dialog.querySelectorAll('button, [role="tab"]'));
      const sampleBtn = buttons.find(b => /Browser|Trình duyệt|Models|Mô hình AI|Shortcuts|Phím tắt/i.test(b.textContent))
        || buttons.find(b => /General|Cài đặt chung|Application|Giao diện/i.test(b.textContent));
      if (!sampleBtn || !sampleBtn.parentElement) return;

      const tabContainer = sampleBtn.parentElement;

      // 1. Tạo button tab ở cột bên trái
      const themeTab = document.createElement('button');
      themeTab.id = 'agy-theme-studio-tab';
      themeTab.className = sampleBtn.className;
      themeTab.setAttribute('type', 'button');
      themeTab.style.cssText = sampleBtn.style.cssText;
      themeTab.style.display = 'flex';
      themeTab.style.alignItems = 'center';
      themeTab.style.gap = '8px';
      themeTab.style.cursor = 'pointer';
      themeTab.innerHTML = '<span style="font-size:14px;">🎨</span><span>Tùy biến Theme</span>';

      tabContainer.appendChild(themeTab);

      // 2. Tìm CỘT BÊN PHẢI (vùng nội dung chính rộng rãi)
      function findRightColumn() {
        let parent = tabContainer;
        while (parent && parent.parentElement && parent.parentElement !== document.body) {
          const grand = parent.parentElement;
          for (const sibling of grand.children) {
            if (sibling !== parent && !sibling.contains(tabContainer) && sibling.clientWidth > 250) {
              return sibling;
            }
          }
          parent = grand;
        }
        const candidates = Array.from(dialog.querySelectorAll('div')).filter(d => !d.contains(tabContainer) && d.clientWidth > 300);
        candidates.sort((a, b) => (b.clientWidth * b.clientHeight) - (a.clientWidth * a.clientHeight));
        return candidates[0] || null;
      }

      // 3. Tạo panel Theme Studio rộng rãi
      let customPanel = dialog.querySelector('#agy-theme-studio-panel');
      if (!customPanel) {
        customPanel = document.createElement('div');
        customPanel.id = 'agy-theme-studio-panel';
        customPanel.style.cssText = 'display:none; width:100%; height:100%; flex:1; background:#121622 !important; color:#EAE6D3; padding:24px 28px; border-radius:12px; overflow-y:auto; box-sizing:border-box; font-family:' + DEFAULT_FONT_STACK + '; z-index:10;';

        const currentPreset = localStorage.getItem('agy_selected_preset') || 'kanagawa-wave';
        const currentFont = localStorage.getItem('agy_font_family') || '';
        const currentWp = localStorage.getItem('agy_custom_wallpaper') || '';
        const currentDim = localStorage.getItem('agy_wallpaper_dim') || '35';
        const currentBlur = localStorage.getItem('agy_glass_blur') || '24';
        const currentAlpha = localStorage.getItem('agy_sidebar_alpha') || '44';
        const catEnabled = localStorage.getItem('antigravity_cat_enabled') !== 'false';
        const viEnabled = localStorage.getItem('agy_vietnamese_enabled') !== 'false';
        const quotaEnabled = localStorage.getItem(QUOTA_ENABLED_KEY) !== 'false';

        // Render Preset Grid HTML
        const presetCardsHtml = Object.entries(PRESETS).map(([id, p]) => {
          const isSelected = (id === currentPreset);
          const swatchesHtml = p.swatches.map(c =>
            `<span style="display:inline-block; width:14px; height:14px; border-radius:50%; background:${c}; border:1px solid rgba(255,255,255,0.2);"></span>`
          ).join('');

          const borderCol = isSelected ? '#E6C384' : 'rgba(122,168,159,0.2)';
          const bgCol = isSelected ? 'rgba(230,195,132,0.12)' : 'rgba(20,26,38,0.6)';
          const badgeHtml = isSelected
            ? '<span style="font-size:11px; font-weight:600; color:#E6C384; background:rgba(230,195,132,0.2); padding:2px 6px; border-radius:6px;">✓ Đang dùng</span>'
            : '';

          return `
<div class="agy-preset-card" data-preset-id="${id}" style="border:2px solid ${borderCol}; background:${bgCol}; border-radius:10px; padding:14px; cursor:pointer; transition:all 0.15s ease; display:flex; flex-direction:column; justify-content:space-between; min-height:88px;">
  <div>
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
      <span style="font-weight:600; font-size:14px; color:${isSelected ? '#E6C384' : '#EAE6D3'};">${p.name}</span>
      <div class="agy-card-badge">${badgeHtml}</div>
    </div>
    <div style="font-size:11px; color:#A6A69C; margin-bottom:10px;">${p.desc}</div>
  </div>
  <div style="display:flex; gap:6px; align-items:center;">
    ${swatchesHtml}
  </div>
</div>
`;
        }).join('');

        // Render Font Pills HTML
        const fontList = [
          { label: "Mặc định", val: "DEFAULT" },
          { label: "JetBrains Mono", val: "JetBrains Mono" },
          { label: "Fira Code", val: "Fira Code" },
          { label: "Cascadia Code", val: "Cascadia Code" },
          { label: "Inter", val: "Inter" },
          { label: "Consolas", val: "Consolas" }
        ];

        const fontPillsHtml = fontList.map(f => {
          const isAct = (currentFont === f.val) || (!currentFont && f.val === 'DEFAULT');
          const bg = isAct ? '#2D4F67' : 'rgba(255,255,255,0.06)';
          const border = isAct ? '#7AA89F' : 'rgba(255,255,255,0.12)';
          const col = isAct ? '#EAE6D3' : '#A6A69C';
          return `<button type="button" class="agy-font-pill" data-font="${f.val}" style="padding:6px 12px; border-radius:8px; font-size:12px; font-weight:500; cursor:pointer; background:${bg}; border:1px solid ${border}; color:${col}; transition:all 0.15s;">${f.label}</button>`;
        }).join('');

        const previewStyle = currentWp ? ('background-image:url(\"' + currentWp + '\");') : '';
        const previewText = currentWp ? '' : 'Mặc định';

        customPanel.innerHTML = [
          '<div style="border-bottom:1px solid rgba(122,168,159,0.25); padding-bottom:16px; margin-bottom:20px;">',
          '  <h2 style="margin:0; font-size:20px; font-weight:600; color:#E6C384; display:flex; align-items:center; gap:10px;">',
          '    <span>🎨</span> Antigravity Theme Studio <span style="font-size:11px; padding:2px 8px; background:rgba(122,168,159,0.2); border-radius:10px; color:#7AA89F;">v2.5.0</span>',
          '  </h2>',
          '  <p style="margin:6px 0 0; font-size:13px; color:#A6A69C;">Chọn bảng màu preset, font chữ, độ mờ kính Acrylic và hình nền trực tiếp — áp dụng ngay tức thì không cần khởi động lại.</p>',
          '</div>',

          '<!-- Mục 1: Bộ 9 Preset Màu Trực Quan -->',
          '<div style="background:rgba(20,26,38,0.7); border:1px solid rgba(122,168,159,0.18); border-radius:12px; padding:20px; margin-bottom:20px;">',
          '  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">',
          '    <h3 style="margin:0; font-size:15px; font-weight:600; color:#7AA89F; display:flex; align-items:center; gap:8px;">',
          '      <span>🎨</span> Bảng Preset Màu (Click chọn đổi màu ngay)',
          '    </h3>',
          '    <button type="button" id="agy-preset-reset-cli-btn" style="padding:4px 10px; font-size:11px; background:rgba(122,168,159,0.15); border:1px solid rgba(122,168,159,0.35); color:#EAE6D3; border-radius:6px; cursor:pointer;">🔄 Theo cấu hình CLI</button>',
          '  </div>',
          '  <div id="agy-preset-grid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(210px, 1fr)); gap:12px;">',
          '    ' + presetCardsHtml,
          '  </div>',
          '</div>',

          '<!-- Mục 2: Font chữ giao diện -->',
          '<div style="background:rgba(20,26,38,0.7); border:1px solid rgba(122,168,159,0.18); border-radius:12px; padding:20px; margin-bottom:20px;">',
          '  <h3 style="margin:0 0 12px; font-size:15px; font-weight:600; color:#7AA89F; display:flex; align-items:center; gap:8px;">',
          '    <span>🔤</span> Font chữ giao diện (Font Family)',
          '  </h3>',
          '  <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-bottom:12px;">',
          '    ' + fontPillsHtml,
          '  </div>',
          '  <div style="display:flex; gap:10px; align-items:center;">',
          '    <input type="text" id="agy-custom-font-input" placeholder="Hoặc nhập tên font cài trên máy (vd: Roboto Mono, Consolas)..." value="' + (currentFont && currentFont !== 'DEFAULT' ? currentFont : '') + '" style="flex:1; background:rgba(0,0,0,0.3); border:1px solid rgba(122,168,159,0.3); color:#EAE6D3; padding:8px 12px; border-radius:8px; font-size:12px;" />',
          '    <button type="button" id="agy-custom-font-apply-btn" style="padding:8px 14px; font-size:12px; background:#2D4F67; border:none; color:#EAE6D3; border-radius:8px; cursor:pointer;">Áp dụng Font</button>',
          '  </div>',
          '</div>',

          '<!-- Mục 3: Acrylic Glassmorphism & Độ mờ UI -->',
          '<div style="background:rgba(20,26,38,0.7); border:1px solid rgba(122,168,159,0.18); border-radius:12px; padding:20px; margin-bottom:20px;">',
          '  <h3 style="margin:0 0 14px; font-size:15px; font-weight:600; color:#7AA89F; display:flex; align-items:center; gap:8px;">',
          '    <span>✨</span> Kính mờ Acrylic & Độ mờ Panel (Glassmorphism)',
          '  </h3>',
          '  <div style="display:flex; flex-direction:column; gap:16px; font-size:13px; color:#C5C9C5;">',
          '    <div style="display:flex; align-items:center; justify-content:space-between;">',
          '      <span>Độ mờ kính Acrylic (Acrylic Blur):</span>',
          '      <div style="display:flex; align-items:center; gap:12px;">',
          '        <input type="range" id="agy-glass-blur-slider" min="0" max="50" value="' + currentBlur + '" style="width:160px; accent-color:#7AA89F; cursor:pointer;" />',
          '        <span id="agy-glass-blur-val" style="width:36px; text-align:right; font-family:monospace;">' + currentBlur + 'px</span>',
          '      </div>',
          '    </div>',
          '    <div style="display:flex; align-items:center; justify-content:space-between;">',
          '      <span>Độ trong suốt thanh bên (Sidebar Opacity):</span>',
          '      <div style="display:flex; align-items:center; gap:12px;">',
          '        <input type="range" id="agy-sidebar-alpha-slider" min="15" max="95" value="' + currentAlpha + '" style="width:160px; accent-color:#7AA89F; cursor:pointer;" />',
          '        <span id="agy-sidebar-alpha-val" style="width:36px; text-align:right; font-family:monospace;">' + currentAlpha + '%</span>',
          '      </div>',
          '    </div>',
          '  </div>',
          '</div>',

          '<!-- Mục 4: Hình nền tùy chỉnh -->',
          '<div style="background:rgba(20,26,38,0.7); border:1px solid rgba(122,168,159,0.18); border-radius:12px; padding:20px; margin-bottom:20px;">',
          '  <h3 style="margin:0 0 14px; font-size:15px; font-weight:600; color:#7AA89F; display:flex; align-items:center; gap:8px;">',
          '    <span>🖼️</span> Hình nền tùy chỉnh (Custom Wallpaper)',
          '  </h3>',
          '  <div style="display:flex; gap:20px; align-items:center; margin-bottom:16px;">',
          '    <div id="agy-wp-preview" style="width:160px; height:100px; border-radius:8px; border:1px solid rgba(122,168,159,0.3); background-size:cover; background-position:center; background-color:#0d111a; display:flex; align-items:center; justify-content:center; color:#737C73; font-size:12px; ' + previewStyle + '">',
          '      ' + previewText,
          '    </div>',
          '    <div style="flex:1; display:flex; flex-direction:column; gap:10px;">',
          '      <label style="display:inline-flex; align-items:center; justify-content:center; gap:8px; background:#2D4F67; color:#EAE6D3; padding:8px 18px; border-radius:8px; font-size:13px; font-weight:500; cursor:pointer; width:fit-content; transition:background 0.2s;">',
          '        <span>📂 Chọn ảnh từ máy tính</span>',
          '        <input type="file" id="agy-wp-file-input" accept="image/*" style="display:none;" />',
          '      </label>',
          '      <button id="agy-wp-reset-btn" type="button" style="display:inline-flex; align-items:center; gap:6px; background:rgba(196,116,110,0.15); border:1px solid rgba(196,116,110,0.3); color:#E46876; padding:6px 14px; border-radius:8px; font-size:12px; cursor:pointer; width:fit-content;">',
          '        <span>🗑️ Xóa ảnh nền (về màu preset)</span>',
          '      </button>',
          '    </div>',
          '  </div>',
          '  <div style="display:flex; align-items:center; justify-content:space-between; font-size:13px; color:#C5C9C5;">',
          '    <span>Độ mờ tối của hình nền (Dim Scrim):</span>',
          '    <div style="display:flex; align-items:center; gap:12px;">',
          '      <input type="range" id="agy-wp-dim" min="0" max="80" value="' + currentDim + '" style="width:160px; accent-color:#7AA89F; cursor:pointer;" />',
          '      <span id="agy-wp-dim-val" style="width:36px; text-align:right; font-family:monospace;">' + currentDim + '%</span>',
          '    </div>',
          '  </div>',
          '</div>',

          '<!-- Mục 5: Tiện ích -->',
          '<div style="background:rgba(20,26,38,0.7); border:1px solid rgba(122,168,159,0.18); border-radius:12px; padding:20px;">',
          '  <h3 style="margin:0 0 14px; font-size:15px; font-weight:600; color:#7AA89F; display:flex; align-items:center; gap:8px;">',
          '    <span>⚙️</span> Tiện ích nâng cao',
          '  </h3>',
          '  <div style="display:flex; flex-direction:column; gap:16px; font-size:13px; color:#C5C9C5;">',
          '    <div style="display:flex; align-items:center; justify-content:space-between;">',
          '      <div>',
          '        <div style="font-weight:500; color:#EAE6D3; font-size:14px;">🐱 Thú cưng Cyber-Cat</div>',
          '        <div style="font-size:12px; color:#8A8980; margin-top:2px;">Mèo neon có thể kéo thả tự do trên màn hình.</div>',
          '      </div>',
          '      <div style="display:flex; align-items:center; gap:10px;">',
          '        <button id="agy-cat-reset-btn" type="button" style="padding:4px 10px; font-size:12px; background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.15); color:#EAE6D3; border-radius:6px; cursor:pointer;">Đặt lại vị trí</button>',
          '        <input type="checkbox" id="agy-cat-toggle" ' + (catEnabled ? 'checked' : '') + ' style="width:18px; height:18px; accent-color:#7AA89F; cursor:pointer;" />',
          '      </div>',
          '    </div>',
          '    <div style="display:flex; align-items:center; justify-content:space-between; border-top:1px solid rgba(255,255,255,0.08); padding-top:14px;">',
          '      <div>',
          '        <div style="font-weight:500; color:#EAE6D3; font-size:14px;">🇻🇳 Giao diện Tiếng Việt</div>',
          '        <div style="font-size:12px; color:#8A8980; margin-top:2px;">Bật / Tắt dịch các nút bấm và menu sang tiếng Việt.</div>',
          '      </div>',
          '      <input type="checkbox" id="agy-vi-toggle" ' + (viEnabled ? 'checked' : '') + ' style="width:18px; height:18px; accent-color:#7AA89F; cursor:pointer;" />',
          '    </div>',
          '    <div style="display:flex; align-items:center; justify-content:space-between; border-top:1px solid rgba(255,255,255,0.08); padding-top:14px;">',
          '      <div>',
          '        <div style="font-weight:500; color:#EAE6D3; font-size:14px;">📊 Hiện Quota Usage trên thanh Composer</div>',
          '        <div style="font-size:12px; color:#8A8980; margin-top:2px;">Hiển thị % quota còn lại, thời gian reset và bảng chi tiết khi hover ngay trên khung chat.</div>',
          '      </div>',
          '      <input type="checkbox" id="agy-quota-toggle" ' + (quotaEnabled ? 'checked' : '') + ' style="width:18px; height:18px; accent-color:#7AA89F; cursor:pointer;" />',
          '    </div>',
          '  </div>',
          '</div>'
        ].join('');
      }

      // 4. Bind Events for Presets, Fonts, Sliders, Wallpaper, Pet
      const presetCards = customPanel.querySelectorAll('.agy-preset-card');
      const presetResetCliBtn = customPanel.querySelector('#agy-preset-reset-cli-btn');

      if (presetResetCliBtn) {
        presetResetCliBtn.onclick = () => {
          localStorage.removeItem('agy_selected_preset');
          presetCards.forEach(c => {
            const isDef = (c.getAttribute('data-preset-id') === 'kanagawa-wave');
            c.style.border = isDef ? '2px solid #7AA89F' : '2px solid rgba(122,168,159,0.2)';
            c.style.background = isDef ? 'rgba(122,168,159,0.12)' : 'rgba(20,26,38,0.6)';
            const titleSpan = c.querySelector('span');
            if (titleSpan) titleSpan.style.color = isDef ? '#7AA89F' : '#EAE6D3';
            const badgeDiv = c.querySelector('.agy-card-badge');
            if (badgeDiv) {
              badgeDiv.innerHTML = isDef
                ? '<span style="font-size:11px; font-weight:600; color:#7AA89F; background:rgba(122,168,159,0.2); padding:2px 6px; border-radius:6px;">✓ Theo CLI</span>'
                : '';
            }
          });
          applyRuntimeTheme();
        };
      }

      presetCards.forEach(card => {
        card.onclick = () => {
          const id = card.getAttribute('data-preset-id');
          if (!id) return;
          localStorage.setItem('agy_selected_preset', id);

          // Update active card styling
          presetCards.forEach(c => {
            const isThis = (c === card);
            c.style.border = isThis ? '2px solid #E6C384' : '2px solid rgba(122,168,159,0.2)';
            c.style.background = isThis ? 'rgba(230,195,132,0.12)' : 'rgba(20,26,38,0.6)';
            const titleSpan = c.querySelector('span');
            if (titleSpan) titleSpan.style.color = isThis ? '#E6C384' : '#EAE6D3';
            const badgeDiv = c.querySelector('.agy-card-badge');
            if (badgeDiv) {
              badgeDiv.innerHTML = isThis
                ? '<span style="font-size:11px; font-weight:600; color:#E6C384; background:rgba(230,195,132,0.2); padding:2px 6px; border-radius:6px;">✓ Đang dùng</span>'
                : '';
            }
          });

          applyRuntimeTheme();
        };
      });

      // Bind Font Pills
      const fontPills = customPanel.querySelectorAll('.agy-font-pill');
      const fontInput = customPanel.querySelector('#agy-custom-font-input');
      const fontApplyBtn = customPanel.querySelector('#agy-custom-font-apply-btn');

      fontPills.forEach(pill => {
        pill.onclick = () => {
          const f = pill.getAttribute('data-font');
          localStorage.setItem('agy_font_family', f);
          fontPills.forEach(p => {
            const isThis = (p === pill);
            p.style.background = isThis ? '#2D4F67' : 'rgba(255,255,255,0.06)';
            p.style.borderColor = isThis ? '#7AA89F' : 'rgba(255,255,255,0.12)';
            p.style.color = isThis ? '#EAE6D3' : '#A6A69C';
          });
          if (fontInput) fontInput.value = (f === 'DEFAULT' ? '' : f);
          applyRuntimeTheme();
        };
      });

      if (fontApplyBtn && fontInput) {
        fontApplyBtn.onclick = () => {
          const customF = fontInput.value.trim();
          if (customF) {
            localStorage.setItem('agy_font_family', customF);
            fontPills.forEach(p => {
              p.style.background = 'rgba(255,255,255,0.06)';
              p.style.borderColor = 'rgba(255,255,255,0.12)';
              p.style.color = '#A6A69C';
            });
            applyRuntimeTheme();
          }
        };
      }

      // Wallpaper
      const fileInput = customPanel.querySelector('#agy-wp-file-input');
      const preview = customPanel.querySelector('#agy-wp-preview');
      const resetBtn = customPanel.querySelector('#agy-wp-reset-btn');
      const dimSlider = customPanel.querySelector('#agy-wp-dim');
      const dimVal = customPanel.querySelector('#agy-wp-dim-val');
      const blurSlider = customPanel.querySelector('#agy-glass-blur-slider');
      const blurVal = customPanel.querySelector('#agy-glass-blur-val');
      const alphaSlider = customPanel.querySelector('#agy-sidebar-alpha-slider');
      const alphaVal = customPanel.querySelector('#agy-sidebar-alpha-val');
      const catToggle = customPanel.querySelector('#agy-cat-toggle');
      const catReset = customPanel.querySelector('#agy-cat-reset-btn');
      const viToggle = customPanel.querySelector('#agy-vi-toggle');
      const quotaToggle = customPanel.querySelector('#agy-quota-toggle');

      if (fileInput) {
        fileInput.onchange = (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            const b64 = ev.target.result;
            localStorage.setItem('agy_custom_wallpaper', b64);
            preview.style.backgroundImage = 'url("' + b64 + '")';
            preview.textContent = '';
            applyRuntimeTheme();
          };
          reader.readAsDataURL(file);
        };
      }

      if (resetBtn) {
        resetBtn.onclick = () => {
          localStorage.removeItem('agy_custom_wallpaper');
          preview.style.backgroundImage = 'none';
          preview.textContent = 'Mặc định';
          applyRuntimeTheme();
        };
      }

      if (dimSlider) {
        dimSlider.oninput = () => {
          dimVal.textContent = dimSlider.value + '%';
          localStorage.setItem('agy_wallpaper_dim', dimSlider.value);
          applyRuntimeTheme();
        };
      }

      if (blurSlider) {
        blurSlider.oninput = () => {
          blurVal.textContent = blurSlider.value + 'px';
          localStorage.setItem('agy_glass_blur', blurSlider.value);
          applyRuntimeTheme();
        };
      }

      if (alphaSlider) {
        alphaSlider.oninput = () => {
          alphaVal.textContent = alphaSlider.value + '%';
          localStorage.setItem('agy_sidebar_alpha', alphaSlider.value);
          applyRuntimeTheme();
        };
      }

      if (catToggle) {
        catToggle.onchange = () => {
          localStorage.setItem('antigravity_cat_enabled', catToggle.checked ? 'true' : 'false');
          const cat = document.getElementById('antigravity-cyber-cat');
          if (cat) cat.style.display = catToggle.checked ? 'block' : 'none';
        };
      }

      if (catReset) {
        catReset.onclick = () => {
          localStorage.removeItem('antigravity_cat_x');
          localStorage.removeItem('antigravity_cat_y');
          const catWrapper = document.querySelector('#antigravity-cyber-cat .cat-wrapper');
          if (catWrapper) {
            catWrapper.style.left = 'auto';
            catWrapper.style.top = 'auto';
            catWrapper.style.right = '25px';
            catWrapper.style.bottom = '100px';
          }
        };
      }

      if (viToggle) {
        viToggle.onchange = () => {
          localStorage.setItem('agy_vietnamese_enabled', viToggle.checked ? 'true' : 'false');
        };
      }

      if (quotaToggle) {
        quotaToggle.onchange = () => {
          localStorage.setItem(QUOTA_ENABLED_KEY, quotaToggle.checked ? 'true' : 'false');
          if (typeof refreshQuotaUiFn === 'function') {
            refreshQuotaUiFn();
          }
        };
      }

      // 5. Click Handler: Hiển thị Theme Studio ở CỘT BÊN PHẢI RỘNG RÃI
      dialog.addEventListener('click', (e) => {
        const target = e.target.closest('button, [role="tab"]');
        if (!target) return;

        const rightCol = findRightColumn();
        if (!rightCol) return;

        if (target === themeTab || themeTab.contains(target)) {
          tabContainer.querySelectorAll('button, [role="tab"]').forEach(b => {
            b.style.setProperty('background', 'transparent', 'important');
            b.style.setProperty('background-color', 'transparent', 'important');
            b.style.fontWeight = 'normal';
          });
          themeTab.style.setProperty('background', 'rgba(122,168,159,0.22)', 'important');
          themeTab.style.setProperty('background-color', 'rgba(122,168,159,0.22)', 'important');
          themeTab.style.fontWeight = '600';

          // Ẩn tất cả các phần tử con hiện có trong CỘT BÊN PHẢI
          Array.from(rightCol.children).forEach(child => {
            if (child === customPanel) return;
            if (!child.hasAttribute('data-agy-prev-disp')) {
              child.setAttribute('data-agy-prev-disp', child.style.display || 'block');
            }
            child.style.display = 'none';
          });

          // Gắn customPanel vào CỘT BÊN PHẢI
          if (!rightCol.contains(customPanel)) {
            rightCol.appendChild(customPanel);
          }
          customPanel.style.display = 'block';

        } else if (tabContainer.contains(target)) {
          tabContainer.querySelectorAll('button, [role="tab"]').forEach(b => {
            if (b !== themeTab) {
              b.style.removeProperty('background');
              b.style.removeProperty('background-color');
            }
          });
          themeTab.style.setProperty('background', 'transparent', 'important');
          themeTab.style.setProperty('background-color', 'transparent', 'important');
          themeTab.style.fontWeight = 'normal';
          customPanel.style.display = 'none';

          // Hiện lại các con ban đầu của CỘT BÊN PHẢI
          Array.from(rightCol.children).forEach(child => {
            if (child === customPanel) return;
            const prev = child.getAttribute('data-agy-prev-disp');
            if (prev) {
              child.style.display = (prev === 'block' ? '' : prev);
            }
          });
        }
      }, true);
    }

    setInterval(injectTab, 1000);
  }

  function setupQuotaWidget() {
    if (!IS_BROWSER || quotaHooksInstalled) return;
    quotaHooksInstalled = true;
    loadQuotaCache();

    const STYLE_ID = 'agy-quota-hud-style';
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = `
#agy-quota-widget {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 9px;
  margin-left: auto;
  margin-right: 6px;
  border-radius: 9999px;
  font-size: 11.5px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  user-select: none;
  border: 1px solid var(--agy-q-border, rgba(122,168,159,0.28));
  background: var(--agy-q-bg, rgba(18,24,38,0.55));
  color: var(--agy-q-color, #CFC8A3);
  transition: transform 0.12s ease, background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
}
#agy-quota-widget:hover {
  transform: translateY(-0.5px);
  filter: brightness(1.08);
}
#agy-quota-widget .agy-q-sep {
  opacity: 0.55;
}
#agy-quota-widget .agy-q-reset {
  opacity: 0.85;
  font-variant-numeric: tabular-nums;
}
#agy-quota-widget .agy-q-seg {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
#agy-quota-widget .agy-q-tag {
  font-size: 10.5px;
  opacity: 0.78;
  font-weight: 600;
}
#agy-quota-widget .agy-q-pct {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
#agy-quota-widget .agy-q-div {
  width: 1px;
  height: 11px;
  background: rgba(255, 255, 255, 0.18);
  margin: 0 3px;
  flex-shrink: 0;
}
body.theme-light #agy-quota-widget {
  background: var(--agy-q-bg-light, rgba(67,67,108,0.08));
  color: var(--agy-q-color-light, #3E3E4C);
}
body.theme-light #agy-quota-widget .agy-q-div {
  background: rgba(67, 67, 108, 0.22);
}
#agy-quota-popover {
  position: fixed;
  z-index: 99999;
  width: 312px;
  max-width: calc(100vw - 24px);
  max-height: 360px;
  overflow-y: auto;
  border-radius: 12px;
  padding: 12px 14px;
  box-sizing: border-box;
  background: rgba(15, 20, 29, 0.97);
  color: #EAE6D3;
  border: 1px solid rgba(126, 156, 216, 0.25);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  font-family: ${DEFAULT_FONT_STACK};
  font-size: 12px;
  display: none;
}
body.theme-light #agy-quota-popover {
  background: rgba(247, 243, 214, 0.98);
  color: #3E3E4C;
  border: 1px solid rgba(67, 67, 108, 0.22);
  box-shadow: 0 14px 32px rgba(62, 62, 76, 0.18);
}
.agy-qp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 8px;
  margin-bottom: 8px;
  border-bottom: 1px solid rgba(122, 168, 159, 0.2);
}
.agy-qp-title {
  font-weight: 600;
  font-size: 12.5px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.agy-qp-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}
.agy-qp-updated {
  font-size: 10.5px;
  opacity: 0.72;
}
.agy-qp-refresh-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  border: 1px solid rgba(122, 168, 159, 0.28);
  background: rgba(122, 168, 159, 0.12);
  color: inherit;
  cursor: pointer;
  font-size: 12px;
  padding: 0;
}
.agy-qp-refresh-btn:hover {
  background: rgba(122, 168, 159, 0.24);
}
@keyframes agy-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
.agy-qp-refresh-btn.is-spinning {
  animation: agy-spin 0.7s linear infinite;
  opacity: 0.75;
}
.agy-qp-list {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.agy-qp-row {
  padding: 7px 9px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
}
body.theme-light .agy-qp-row {
  background: rgba(67, 67, 108, 0.05);
  border-color: rgba(67, 67, 108, 0.1);
}
.agy-qp-row.is-active {
  border-color: rgba(230, 195, 132, 0.42);
  background: rgba(230, 195, 132, 0.08);
}
.agy-qp-row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 5px;
}
.agy-qp-name {
  font-weight: 500;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 5px;
}
.agy-qp-pct {
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}
.agy-qp-bar-track {
  width: 100%;
  height: 4px;
  border-radius: 9999px;
  background: rgba(138, 137, 128, 0.22);
  overflow: hidden;
  margin-bottom: 4px;
}
.agy-qp-bar-fill {
  height: 100%;
  border-radius: 9999px;
  transition: width 0.2s ease;
}
.agy-qp-meta {
  font-size: 10.5px;
  opacity: 0.78;
}
.agy-qp-empty {
  font-size: 11.5px;
  line-height: 1.45;
  opacity: 0.85;
  padding: 4px 0;
}
.agy-qp-sync-btn {
  margin-top: 9px;
  width: 100%;
  padding: 6px 10px;
  border-radius: 7px;
  border: 1px solid rgba(122, 168, 159, 0.35);
  background: rgba(45, 79, 103, 0.45);
  color: #EAE6D3;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
}
body.theme-light .agy-qp-sync-btn {
  background: #43436C;
  color: #F7F3D6;
}
`;
      document.head.appendChild(style);
    }

    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function isQuotaEnabled() {
      return localStorage.getItem(QUOTA_ENABLED_KEY) !== 'false';
    }

    let popover = document.getElementById('agy-quota-popover');
    if (!popover) {
      popover = document.createElement('div');
      popover.id = 'agy-quota-popover';
      document.body.appendChild(popover);
    }

    let hoverCloseTimer = null;
    let isPopoverPinned = false;

    function cancelHoverClose() {
      if (hoverCloseTimer) {
        clearTimeout(hoverCloseTimer);
        hoverCloseTimer = null;
      }
    }

    function scheduleHoverClose() {
      if (isPopoverPinned) return;
      cancelHoverClose();
      hoverCloseTimer = setTimeout(() => {
        popover.style.display = 'none';
      }, 160);
    }

    popover.addEventListener('mouseenter', cancelHoverClose);
    popover.addEventListener('mouseleave', scheduleHoverClose);

    function openModelsSettings() {
      isPopoverPinned = false;
      popover.style.display = 'none';

      const clickModelsTab = () => {
        const dialog = document.querySelector('[role="dialog"]');
        if (!dialog) return false;
        const btns = Array.from(dialog.querySelectorAll('button, [role="tab"]'));
        const modelBtn = btns.find(b => /^(Models|Mô hình AI)$/i.test((b.textContent || '').trim()))
          || btns.find(b => /Models|Mô hình AI/i.test(b.textContent || ''));
        if (modelBtn) {
          modelBtn.click();
          setTimeout(scrapeSettingsModelsQuota, 250);
          return true;
        }
        return false;
      };

      if (clickModelsTab()) return;

      const settingsBtn = document.querySelector('button[aria-label*="Settings" i], button[title*="Settings" i], [data-testid*="settings" i]')
        || Array.from(document.querySelectorAll('[role="navigation"] button, [data-testid="conversation-list-sidebar"] button'))
          .find(b => /\b(Settings|Cài đặt)\b/i.test(b.textContent || ''));
      if (settingsBtn) {
        settingsBtn.click();
        setTimeout(clickModelsTab, 220);
      }
    }

    function detectActiveModelLabel(toolbar, rightAnchor) {
      if (!toolbar) return '';
      const children = Array.from(toolbar.children);
      const rightIdx = rightAnchor ? children.indexOf(rightAnchor) : -1;
      const scopeNodes = rightIdx > 0 ? children.slice(0, rightIdx) : children;
      const candidates = [];
      for (const node of scopeNodes) {
        if (!node || node.id === 'agy-quota-widget') continue;
        if (node.matches && node.matches('button')) candidates.push(node);
        if (node.querySelectorAll) {
          node.querySelectorAll('button').forEach(b => candidates.push(b));
        }
      }
      const modelKeywordRe = /gemini|claude|gpt|o1|o3|o4|sonnet|opus|haiku|neon|flash|pro|llama|qwen|mistral|grok|orchestrator/i;
      let fallback = '';
      for (const btn of candidates) {
        if (btn.id === 'agy-quota-widget') continue;
        const txt = (btn.textContent || '').replace(/\s+/g, ' ').trim();
        if (!txt || txt.length <= 1 || /^(Auto|Ask|Plan)$/i.test(txt)) continue;
        if (modelKeywordRe.test(txt)) return txt;
        if (txt.length > fallback.length) fallback = txt;
      }
      return fallback;
    }

    function findLowestCommonAncestor(elA, elB) {
      if (!elA || !elB) return null;
      const ancestors = new Set();
      let cur = elA.parentElement;
      for (let i = 0; i < 12 && cur && cur !== document.body; i++) {
        ancestors.add(cur);
        cur = cur.parentElement;
      }
      cur = elB.parentElement;
      for (let i = 0; i < 12 && cur && cur !== document.body; i++) {
        if (ancestors.has(cur)) return cur;
        cur = cur.parentElement;
      }
      return null;
    }

    function findDirectChildContaining(parent, target) {
      let cur = target;
      while (cur && cur.parentElement && cur.parentElement !== parent) {
        cur = cur.parentElement;
      }
      return (cur && cur.parentElement === parent) ? cur : null;
    }

    function findComposerAndToolbar() {
      let inputRect = null;
      const inputs = Array.from(document.querySelectorAll('textarea, [contenteditable="true"]'));
      for (const inp of inputs) {
        if (inp.closest('[role="dialog"], [role="navigation"], [data-testid="conversation-list-sidebar"], .monaco-editor, .xterm')) continue;
        const r = inp.getBoundingClientRect();
        if (r.width >= 120 && r.height >= 16 && r.top > 50) {
          if (!inputRect || r.bottom > inputRect.bottom) {
            inputRect = r;
          }
        }
      }

      const rawButtons = Array.from(document.querySelectorAll('button, [role="button"]'));
      const descriptors = [];
      for (const el of rawButtons) {
        if (el.id === 'agy-quota-widget') continue;
        if (el.closest('#agy-quota-widget, #agy-quota-popover, [role="dialog"], [role="menu"], [role="listbox"], [role="navigation"], [data-testid="conversation-list-sidebar"], [data-testid="title-menu-bar"], [data-markdown-root], [data-testid="agent-response"], [data-testid="user-message-bubble"]')) {
          continue;
        }
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0 || rect.top <= 50 || rect.height > 56) continue;
        const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
        descriptors.push({ el, rect, text });
      }

      const pair = selectComposerButtonPair(descriptors, inputRect);
      if (pair && pair.modelBtn && pair.rightBtn) {
        const toolbar = findLowestCommonAncestor(pair.modelBtn.el, pair.rightBtn.el);
        if (toolbar && toolbar !== document.body) {
          const style = window.getComputedStyle(toolbar);
          if (!style.flexDirection || !style.flexDirection.startsWith('column')) {
            const rightAnchor = findDirectChildContaining(toolbar, pair.rightBtn.el);
            if (rightAnchor) {
              return {
                composer: toolbar.parentElement || toolbar,
                toolbar,
                rightAnchor,
                activeModelLabel: pair.modelBtn.text || detectActiveModelLabel(toolbar, rightAnchor)
              };
            }
          }
        }
      }

      // Legacy fallback using explicit data-testid anchors
      let composer = document.querySelector('[data-testid="composer"]');
      if (!composer) {
        const input = document.querySelector('textarea[data-testid="composer-input"], textarea, [contenteditable="true"]');
        if (input) {
          let cur = input.parentElement;
          for (let i = 0; i < 7 && cur && cur !== document.body; i++) {
            if (cur.querySelector('button[data-testid="send-button"], button[data-testid="send-button-loading"], button[data-tooltip-id*="input-send-button"], [data-testid="voice-start-button"], [data-testid="voice-live-pill"]')) {
              composer = cur;
              break;
            }
            cur = cur.parentElement;
          }
        }
      }
      if (!composer) return null;

      const sendBtn = composer.querySelector('button[data-testid="send-button"], button[data-testid="send-button-loading"], button[data-tooltip-id*="input-send-button"], [data-testid="voice-start-button"], [data-testid="voice-live-pill"]');
      if (!sendBtn) return null;

      let row = sendBtn.parentElement;
      for (let i = 0; i < 5 && row && row !== composer; i++) {
        const style = window.getComputedStyle(row);
        const isFlexRow = style.display.includes('flex') && !style.flexDirection.startsWith('column');
        const hasLeftControls = row.querySelectorAll('button').length >= 2;
        if (isFlexRow && hasLeftControls && row.children.length >= 2) {
          const kids = Array.from(row.children).filter(el => el.id !== 'agy-quota-widget');
          const rightAnchor = kids.find(el => el.contains(sendBtn) || RIGHT_MODE_BUTTON_RE.test(el.textContent || ''));
          if (rightAnchor && kids.length >= 2) {
            return {
              composer,
              toolbar: row,
              rightAnchor,
              activeModelLabel: detectActiveModelLabel(row, rightAnchor)
            };
          }
        }
        row = row.parentElement;
      }

      return null;
    }

    function scrapeSettingsModelsQuota() {
      const dialog = document.querySelector('[role="dialog"]');
      if (!dialog) return;
      const studioPanel = dialog.querySelector('#agy-theme-studio-panel');
      if (studioPanel && studioPanel.style.display !== 'none') return;

      const dialogText = dialog.textContent || '';
      if (!/quota|remaining|reset|models|mô hình/i.test(dialogText)) return;

      const items = [];
      const seenEls = new Set();

      dialog.querySelectorAll('[role="progressbar"]').forEach((pb) => {
        const ariaVal = pb.getAttribute('aria-valuenow');
        let container = pb.parentElement;
        for (let i = 0; i < 4 && container && container !== dialog; i++) {
          const txt = (container.innerText || container.textContent || '').trim();
          const pbCount = container.querySelectorAll('[role="progressbar"]').length;
          if (pbCount === 1 && txt.length >= 4 && txt.length <= 280 && /\n|%/.test(txt)) {
            if (!seenEls.has(container)) {
              seenEls.add(container);
              items.push({ text: txt, ariaPercent: ariaVal });
            }
            break;
          }
          container = container.parentElement;
        }
      });

      dialog.querySelectorAll('div, li, section, tr').forEach((el) => {
        if (seenEls.has(el) || el.closest('#agy-theme-studio-panel')) return;
        const txt = (el.innerText || el.textContent || '').trim();
        if (txt.length < 4 || txt.length > 260 || !/\b\d{1,3}\s*%/.test(txt)) return;
        const hasChildWithPct = Array.from(el.children).some(ch => /\b\d{1,3}\s*%/.test(ch.textContent || '') && /[a-zA-Z]{2,}/.test(ch.textContent || ''));
        if (hasChildWithPct) return;
        seenEls.add(el);
        items.push({ text: txt, ariaPercent: null });
      });

      if (items.length > 0) {
        const extracted = extractQuotaFromDomText(items, Date.now());
        if (extracted.length > 0) {
          ingestQuotaModels(extracted);
        }
      }
    }

    function formatUpdatedAgo(updatedAt) {
      if (!updatedAt) return 'Chưa có dữ liệu';
      const sec = Math.max(0, Math.floor((Date.now() - updatedAt) / 1000));
      if (sec < 30) return 'Vừa cập nhật';
      if (sec < 3600) return `${Math.floor(sec / 60)}m trước`;
      return `${Math.floor(sec / 3600)}h trước`;
    }

    function renderPopoverContent(activeModelLabel) {
      const models = orderQuotaEntries(quotaState.models || []);
      const match = findMatchingModelQuota(models, activeModelLabel);
      const activeId = match && match.matched ? normalizeModelName(match.entry.label || match.entry.id) : '';

      let bodyHtml = '';
      if (models.length === 0) {
        bodyHtml = `
          <div class="agy-qp-empty">
            Chưa thu thập được dữ liệu quota từ phiên hiện tại. Mở <strong>Settings → Models</strong> một lần hoặc gửi yêu cầu để tự động đồng bộ.
            <button type="button" class="agy-qp-sync-btn" id="agy-qp-open-models-btn">Mở Settings → Models</button>
          </div>
        `;
      } else {
        bodyHtml = '<div class="agy-qp-list">' + models.map((m) => {
          const pct = typeof m.remainingPct === 'number' ? m.remainingPct : null;
          const tier = getQuotaTier(pct);
          const isActive = activeId && normalizeModelName(m.label || m.id) === activeId;
          const cd = formatResetCountdown(m.resetAt, Date.now(), false);
          const clk = formatResetClock(m.resetAt);
          const resetLabel = cd
            ? (cd === 'Đã reset' ? 'Đã reset' : `Reset sau ${cd}${clk ? ' (' + clk + ')' : ''}`)
            : (pct === 100 ? 'Sẵn sàng (chưa bắt đầu chu kỳ reset)' : 'Chưa rõ thời gian reset');
          return `
            <div class="agy-qp-row ${isActive ? 'is-active' : ''}">
              <div class="agy-qp-row-top">
                <div class="agy-qp-name" title="${escapeHtml(m.label)}">
                  ${isActive ? '<span style="color:#E6C384;">●</span>' : ''}
                  <span>${escapeHtml(m.label)}</span>
                </div>
                <span class="agy-qp-pct" style="color:${tier.color};">${pct !== null ? pct + '%' : '--'}</span>
              </div>
              <div class="agy-qp-bar-track">
                <div class="agy-qp-bar-fill" style="width:${pct !== null ? pct : 0}%; background:${tier.color};"></div>
              </div>
              <div class="agy-qp-meta">${escapeHtml(resetLabel)}</div>
            </div>
          `;
        }).join('') + '</div>';
      }

      popover.innerHTML = `
        <div class="agy-qp-header">
          <div class="agy-qp-title"><span>⚡</span><span>Quota Usage</span></div>
          <div class="agy-qp-actions">
            <span class="agy-qp-updated">${escapeHtml(formatUpdatedAgo(quotaState.updatedAt))}</span>
            <button type="button" class="agy-qp-refresh-btn ${isRefreshingQuota ? 'is-spinning' : ''}" id="agy-qp-refresh-btn" title="${replayRequest ? 'Làm mới quota ngay' : 'Mở Settings → Models để đồng bộ'}">↻</button>
          </div>
        </div>
        ${bodyHtml}
      `;

      const refBtn = popover.querySelector('#agy-qp-refresh-btn');
      if (refBtn) {
        refBtn.onclick = (e) => {
          e.stopPropagation();
          if (replayRequest) {
            triggerBackgroundQuotaRefresh(true);
          } else {
            openModelsSettings();
          }
        };
      }
      const syncBtn = popover.querySelector('#agy-qp-open-models-btn');
      if (syncBtn) syncBtn.onclick = (e) => { e.stopPropagation(); openModelsSettings(); };
    }

    function positionPopover(pill) {
      if (!pill) return;
      popover.style.display = 'block';
      const rect = pill.getBoundingClientRect();
      const popRect = popover.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      let left = rect.left + rect.width / 2 - popRect.width / 2;
      left = Math.max(12, Math.min(vw - popRect.width - 12, left));

      let top = rect.top - popRect.height - 8;
      if (top < 12) {
        top = Math.min(vh - popRect.height - 12, rect.bottom + 8);
      }

      popover.style.left = Math.round(left) + 'px';
      popover.style.top = Math.round(top) + 'px';
    }

    function renderQuotaWidget() {
      const existing = document.getElementById('agy-quota-widget');
      if (!isQuotaEnabled()) {
        if (existing) existing.remove();
        popover.style.display = 'none';
        return;
      }

      const found = findComposerAndToolbar();
      if (!found) {
        if (existing && !document.body.contains(existing)) {
          popover.style.display = 'none';
        }
        return;
      }

      const { toolbar, rightAnchor, activeModelLabel } = found;
      let pill = document.getElementById('agy-quota-widget');
      if (!pill) {
        pill = document.createElement('button');
        pill.id = 'agy-quota-widget';
        pill.type = 'button';

        pill.addEventListener('mouseenter', () => {
          cancelHoverClose();
          const cur = findComposerAndToolbar();
          renderPopoverContent(cur ? cur.activeModelLabel : '');
          positionPopover(pill);
        });
        pill.addEventListener('mouseleave', scheduleHoverClose);
        pill.addEventListener('click', (e) => {
          e.stopPropagation();
          cancelHoverClose();
          if (popover.style.display === 'block' && isPopoverPinned) {
            isPopoverPinned = false;
            popover.style.display = 'none';
          } else {
            isPopoverPinned = true;
            const cur = findComposerAndToolbar();
            renderPopoverContent(cur ? cur.activeModelLabel : '');
            positionPopover(pill);
          }
        });
      }

      if (pill.parentElement !== toolbar || pill.nextElementSibling !== rightAnchor) {
        toolbar.insertBefore(pill, rightAnchor);
      }

      const kids = Array.from(toolbar.children).filter(el => el !== pill);
      const rightIdx = kids.indexOf(rightAnchor);
      const leftKids = rightIdx > 0 ? kids.slice(0, rightIdx) : kids;
      let leftBoundary = toolbar.getBoundingClientRect().left;
      for (const kid of leftKids) {
        const hasContent = (kid.querySelector && kid.querySelector('button, [role="button"], svg')) ||
          (kid.textContent || '').trim().length > 0;
        if (!hasContent) continue;
        const r = kid.getBoundingClientRect();
        if (r.width > 0 && r.right > leftBoundary) {
          leftBoundary = r.right;
        }
      }
      const rightBoundary = rightAnchor.getBoundingClientRect().left;
      const rawGap = rightBoundary - leftBoundary - 18;
      const availableWidth = (rightBoundary > leftBoundary && rawGap > 40)
        ? Math.max(85, Math.floor(rawGap))
        : 340;

      const orderedModels = orderQuotaEntries(quotaState.models || []);
      let segments = selectBarQuotaSegments(orderedModels, availableWidth, Date.now());
      const isLight = document.body.classList.contains('theme-light');
      const iconSvg = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`;

      const buildPillHtml = (segs) => {
        if (!segs || segs.length === 0) {
          return `${iconSvg}<span>Quota</span><span class="agy-q-sep">·</span><span class="agy-q-reset">--</span>`;
        }
        return iconSvg + segs.map((seg, idx) => {
          const segColor = isLight
            ? (seg.tier.level === 'good' ? '#3B6E22' : (seg.tier.level === 'warn' ? '#8A6214' : (seg.tier.level === 'low' ? '#B22A3A' : '#3E3E4C')))
            : seg.tier.color;
          const pctStr = seg.pct !== null ? `${seg.pct}%` : '--';
          const resetHtml = (seg.showReset && seg.resetText)
            ? `<span class="agy-q-sep">·</span><span class="agy-q-reset">${escapeHtml(seg.resetText)}</span>`
            : '';
          const divHtml = idx > 0 ? '<span class="agy-q-div" aria-hidden="true"></span>' : '';
          return `${divHtml}<span class="agy-q-seg"><span class="agy-q-tag">${escapeHtml(seg.shortLabel)}</span><span class="agy-q-pct" style="color:${segColor};">${pctStr}</span>${resetHtml}</span>`;
        }).join('');
      };

      const worstPct = segments.reduce((min, s) => {
        if (s.pct === null || s.pct === undefined) return min;
        return min === null ? s.pct : Math.min(min, s.pct);
      }, null);
      const pillTier = getQuotaTier(worstPct);

      pill.style.setProperty('--agy-q-color', pillTier.color);
      pill.style.setProperty('--agy-q-bg', pillTier.bg);
      pill.style.setProperty('--agy-q-border', pillTier.border);
      if (worstPct !== null) {
        pill.style.setProperty('--agy-q-color-light', pillTier.level === 'good' ? '#3B6E22' : (pillTier.level === 'warn' ? '#8A6214' : '#B22A3A'));
        pill.style.setProperty('--agy-q-bg-light', pillTier.bg);
      } else {
        pill.style.removeProperty('--agy-q-color-light');
        pill.style.removeProperty('--agy-q-bg-light');
      }

      pill.innerHTML = buildPillHtml(segments);
      while (segments.length > 1 && pill.getBoundingClientRect().width > availableWidth + 4) {
        segments = segments.slice(0, -1);
        pill.innerHTML = buildPillHtml(segments);
      }

      if (orderedModels.length > 0) {
        pill.title = orderedModels.map((m) => {
          const r = formatResetCountdown(m.resetAt, Date.now(), false);
          return `${m.label}: ${m.remainingPct ?? '--'}%${r ? ' · ' + r : ''}`;
        }).join('\n');
      } else {
        pill.title = 'Hover hoặc click để xem & đồng bộ Quota Usage';
      }

      if (typeof ResizeObserver !== 'undefined' && toolbar && !toolbar.__agyQuotaResizeObserved) {
        toolbar.__agyQuotaResizeObserved = true;
        try {
          const ro = new ResizeObserver(() => {
            if (toolbar.__agyResizeTimer) clearTimeout(toolbar.__agyResizeTimer);
            toolbar.__agyResizeTimer = setTimeout(() => {
              if (typeof refreshQuotaUiFn === 'function') refreshQuotaUiFn();
            }, 120);
          });
          ro.observe(toolbar);
        } catch (_) {}
      }

      if (popover.style.display === 'block') {
        renderPopoverContent(activeModelLabel);
        positionPopover(pill);
      }
    }

    refreshQuotaUiFn = () => {
      try {
        renderQuotaWidget();
      } catch (e) {
        console.warn('[agy-quota] render error:', e);
      }
    };
    window.__agyQuotaDebug = () => {
      const found = findComposerAndToolbar();
      return {
        enabled: isQuotaEnabled(),
        mounted: Boolean(document.getElementById('agy-quota-widget')),
        activeModelLabel: found ? found.activeModelLabel : '',
        hasToolbar: Boolean(found && found.toolbar),
        modelsCount: (quotaState.models || []).length,
        updatedAt: quotaState.updatedAt,
        lastSource: lastQuotaSource,
        canAutoRefresh: Boolean(replayRequest),
        isRefreshing: isRefreshingQuota
      };
    };
    window.__agyQuotaRefresh = () => triggerBackgroundQuotaRefresh(true);
    refreshQuotaUiFn();

    document.addEventListener('click', (e) => {
      const pill = document.getElementById('agy-quota-widget');
      if (popover.style.display === 'block' && !popover.contains(e.target) && (!pill || !pill.contains(e.target))) {
        isPopoverPinned = false;
        popover.style.display = 'none';
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && popover.style.display === 'block') {
        isPopoverPinned = false;
        popover.style.display = 'none';
      }
    });

    let wasStreaming = document.documentElement.classList.contains('px-streaming') ||
      Boolean(document.querySelector('[data-testid="send-button-loading"]'));
    let streamDoneTimer = null;
    const schedulePostStreamRefresh = () => {
      if (streamDoneTimer) clearTimeout(streamDoneTimer);
      streamDoneTimer = setTimeout(() => {
        triggerBackgroundQuotaRefresh(false);
      }, 2500);
    };

    const classObserver = new MutationObserver(() => {
      const streamingNow = document.documentElement.classList.contains('px-streaming');
      if (wasStreaming && !streamingNow) {
        schedulePostStreamRefresh();
      }
      wasStreaming = streamingNow;
    });
    classObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    let mutTimer = null;
    const observer = new MutationObserver((mutations) => {
      const onlyInternal = mutations.every((m) => {
        const t = m.target;
        return t && (t.id === 'agy-quota-widget' || t.id === 'agy-quota-popover' ||
          (t.closest && (t.closest('#agy-quota-widget') || t.closest('#agy-quota-popover'))));
      });
      if (onlyInternal) return;
      const loadingBtnNow = Boolean(document.querySelector('[data-testid="send-button-loading"]')) ||
        document.documentElement.classList.contains('px-streaming');
      if (wasStreaming && !loadingBtnNow) {
        schedulePostStreamRefresh();
      }
      wasStreaming = loadingBtnNow;

      if (mutTimer) clearTimeout(mutTimer);
      mutTimer = setTimeout(() => {
        refreshQuotaUiFn();
        try { scrapeSettingsModelsQuota(); } catch (_) {}
      }, 250);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    let retryCount = 0;
    const mountPoller = setInterval(() => {
      retryCount++;
      if (!document.getElementById('agy-quota-widget')) {
        refreshQuotaUiFn();
      } else if (retryCount > 10) {
        clearInterval(mountPoller);
      }
      if (retryCount > 30) clearInterval(mountPoller);
    }, 1000);

    setInterval(() => {
      refreshQuotaUiFn();
      const now = Date.now();
      const anyExpired = (quotaState.models || []).some(
        (m) => m && m.resetAt && m.resetAt <= now && quotaState.updatedAt < m.resetAt
      );
      if (anyExpired && replayRequest) {
        triggerBackgroundQuotaRefresh(false);
      }
    }, 30000);

    setInterval(() => {
      if (document.visibilityState === 'visible' && replayRequest) {
        triggerBackgroundQuotaRefresh(false);
      }
    }, 90000);

    const onWakeRefresh = () => {
      if (document.visibilityState === 'visible' && replayRequest && (Date.now() - quotaState.updatedAt > 45000)) {
        triggerBackgroundQuotaRefresh(false);
      }
    };
    window.addEventListener('focus', onWakeRefresh);
    document.addEventListener('visibilitychange', onWakeRefresh);

    let winResizeTimer = null;
    window.addEventListener('resize', () => {
      if (winResizeTimer) clearTimeout(winResizeTimer);
      winResizeTimer = setTimeout(() => {
        refreshQuotaUiFn();
      }, 120);
    });
  }

  runWhenAppReady();
  return 'installed';
})();
