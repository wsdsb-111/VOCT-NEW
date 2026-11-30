"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const normalizeLf = value => String(value).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
const rendererPath = path.join(root, "resources", "app", "out", "renderer", "assets", "index-Dn3qWlAB.js");
const stylePath = path.join(root, "resources", "app", "out", "renderer", "assets", "index-WtJH_nua.css");
const renderer = normalizeLf(fs.readFileSync(rendererPath, "utf8"));
const styles = normalizeLf(fs.readFileSync(stylePath, "utf8"));
const preview = normalizeLf(fs.readFileSync(path.join(root, "ui-theme-preview.html"), "utf8"));
const rendererHtml = fs.readFileSync(path.join(root, "resources/app/out/renderer/index.html"), "utf8");
const comfort = normalizeLf(fs.readFileSync(path.join(root, "resources/app/out/renderer/ui-comfort.css"), "utf8"));
const zhLocale = normalizeLf(fs.readFileSync(path.join(root, "src", "app", "renderer", "v95", "i18n", "locales", "zh-CN.js"), "utf8"));
const enLocale = normalizeLf(fs.readFileSync(path.join(root, "src", "app", "renderer", "v95", "i18n", "locales", "en-US.js"), "utf8"));
const localeLegacyNav = locale => {
  const match = locale.match(/legacyUi:\s*\{\s*nav:\s*\{([^}]*)\}/);
  assert.ok(match, "Legacy UI dictionaries must expose legacyUi.nav");
  return match[1];
};
const zhLegacyNav = localeLegacyNav(zhLocale);
const enLegacyNav = localeLegacyNav(enLocale);
assert.equal(normalizeLf("color: #263b37;\r\n  text-shadow: none;"), "color: #263b37;\n  text-shadow: none;", "CRLF checkouts must use the same assertion text");
const finalThemeBlock = styles.slice(styles.lastIndexOf("/* V8.8 visual theme backgrounds"));

const themes = [
  { key: "parchment", label: "游牧", localeKey: "themeParchment", zhTitle: "游牧风格", enTitle: "Nomadic parchment style", image: "草原游牧.png" },
  { key: "knight", label: "骑士", localeKey: "themeKnight", zhTitle: "骑士纹章风格", enTitle: "Knight heraldry style", image: "中世纪骑士.png" },
  { key: "ink", label: "水墨", localeKey: "themeInk", zhTitle: "水墨画卷风格", enTitle: "Ink scroll style", image: "中国古典.png" }
];

for (const theme of themes) {
  const cssImage = `../../../../../image/${theme.image}`;
  const buttonImage = `./assets/theme-${theme.key === "parchment" ? "parchment" : theme.key === "knight" ? "knight" : "ink"}-v1.png`;
  const cssImagePath = path.resolve(path.dirname(stylePath), cssImage);

  assert.ok(fs.existsSync(cssImagePath), `${theme.label} background image is missing`);
  assert.match(finalThemeBlock, new RegExp(`data-votc-theme="${theme.key}"`));
  assert.ok(finalThemeBlock.includes(`--votc-style-image: url("${cssImage}")`), `${theme.label} CSS image mapping is missing`);
  assert.ok(renderer.includes(`src: "${buttonImage}"`), `${theme.label} theme control icon must keep its stable renderer reference`);
}

for (const theme of themes) {
  const translationKey = `legacyUi.nav.${theme.localeKey}`;
  assert.ok(renderer.includes(`title: v95Runtime.t("${translationKey}")`), `${theme.label} theme title must use ${translationKey}`);
  assert.ok(renderer.includes(`"aria-label": v95Runtime.t("${translationKey}")`), `${theme.label} theme aria-label must use ${translationKey}`);
  assert.ok(zhLegacyNav.includes(`${theme.localeKey}: "${theme.zhTitle}"`), `${theme.label} Chinese theme label must match ${theme.localeKey}`);
  assert.ok(enLegacyNav.includes(`${theme.localeKey}: "${theme.enTitle}"`), `${theme.label} English theme label must match ${theme.localeKey}`);
}
assert.ok(renderer.includes('"aria-label": v95Runtime.t("legacyUi.nav.themeGroup")'), "Theme switcher group aria-label must use its translation key");
assert.ok(zhLegacyNav.includes('themeGroup: "界面风格"'), "Chinese theme switcher group label must match themeGroup");
assert.ok(enLegacyNav.includes('themeGroup: "Interface style"'), "English theme switcher group label must match themeGroup");

const nomadIconPath = path.join(root, "resources", "app", "out", "renderer", "assets", "theme-parchment-v1.png");
const nomadIcon = fs.readFileSync(nomadIconPath);
assert.deepStrictEqual(Array.from(nomadIcon.subarray(0, 8)), [137, 80, 78, 71, 13, 10, 26, 10], "游牧主题图标必须是有效 PNG");
assert.strictEqual(nomadIcon.readUInt32BE(16), 1254, "游牧主题图标宽度必须保持 1254px");
assert.strictEqual(nomadIcon.readUInt32BE(20), 1254, "游牧主题图标高度必须保持 1254px");
assert.strictEqual(nomadIcon[25], 6, "游牧主题图标必须使用 RGBA 透明通道，不能保留方形底色");

const transparencyContracts = [
  ["游牧", "linear-gradient(rgba(250, 247, 239, 0.45), rgba(241, 235, 220, 0.56))", "rgba(250, 246, 235, 0.8)"],
  ["骑士", "linear-gradient(rgba(18, 19, 23, 0.58), rgba(12, 13, 17, 0.68))", "rgba(22, 23, 28, 0.82)"],
  ["水墨", "linear-gradient(rgba(225, 222, 209, 0.24), rgba(207, 207, 192, 0.34))", "rgba(250, 247, 238, 0.78)"]
];

for (const [label, contentOverlay, surface] of transparencyContracts) {
  assert.ok(finalThemeBlock.includes(`--votc-content-overlay: ${contentOverlay}`), `${label} content overlay must leave the background visible`);
  assert.ok(finalThemeBlock.includes(`--votc-surface: ${surface}`), `${label} cards must remain translucent`);
}

assert.match(finalThemeBlock, /:root\[data-votc-theme="parchment"\] \.worldline-view/);
assert.match(finalThemeBlock, /background-color: rgba\(190, 202, 196, 0\.72\)/);
assert.match(finalThemeBlock, /background-color: rgba\(232, 233, 221, 0\.78\)/);
assert.match(finalThemeBlock, /:root\[data-votc-theme="ink"\] \.worldline-view/);
assert.match(finalThemeBlock, /background-color: rgba\(181, 166, 141, 0\.58\)/);
assert.match(finalThemeBlock, /background-color: rgba\(247, 237, 215, 0\.8\)/);
assert.match(finalThemeBlock, /color: #26322f/);
assert.match(finalThemeBlock, /color: #302b26/);
assert.ok(finalThemeBlock.includes("--votc-style-overlay: linear-gradient(rgba(43, 53, 48, 0.1), rgba(33, 43, 39, 0.18))"), "水墨 outer background must use the lowered-brightness overlay");
assert.match(finalThemeBlock, /:root\[data-votc-theme="ink"\] \.config-header \.court-theme-button img/);
assert.match(finalThemeBlock, /grayscale\(0\.72\).*hue-rotate\(92deg\).*brightness\(0\.66\)/);
assert.match(finalThemeBlock, /:root\[data-votc-theme="ink"\] \.config-header \.court-theme-button\.active img/);
assert.match(finalThemeBlock, /:root\[data-votc-theme="ink"\] \.config-header \.tooltip-button \.tooltip-icon/);
assert.match(finalThemeBlock, /color: #344b47 !important/);
assert.match(finalThemeBlock, /color: #9a6a3d !important/);
assert.ok(finalThemeBlock.includes('color: #263b37;\n  text-shadow: none;'), "水墨摘要姓名必须使用无模糊阴影的深黛墨色");
assert.ok(finalThemeBlock.includes('color: #80532f;\n  text-shadow: none;'), "水墨摘要计数必须使用清晰的沉铜色");
assert.ok(styles.includes("rgba(173, 145, 129, 0.52)"), "水墨玩家对话框必须降低纸白亮度");
assert.ok(styles.includes("rgba(151, 166, 157, 0.56)"), "水墨 NPC 对话框必须使用青灰遮罩");
assert.ok(styles.includes("background: rgba(166, 178, 168, 0.44);"), "水墨系统消息必须使用低亮度青灰底色");
assert.ok(finalThemeBlock.includes("background-color: #d8d9cc !important;"), "水墨游戏对话区必须与配置页分开降低亮度");
assert.ok(finalThemeBlock.includes("linear-gradient(rgba(195, 199, 187, 0.34), rgba(179, 188, 176, 0.44))"), "水墨游戏对话区必须使用轻微青灰遮罩");
assert.ok(finalThemeBlock.includes("repeating-linear-gradient(135deg, rgba(244, 205, 139, 0.1) 0 2px"), "游牧按钮必须使用织纹皮革表面");
assert.ok(finalThemeBlock.includes("clip-path: polygon(8px 0, calc(100% - 8px) 0, 100% 8px"), "游牧按钮必须使用皮牌切角轮廓");
assert.ok(finalThemeBlock.includes("radial-gradient(circle at 9px 50%, #b49358 0 1px"), "骑士按钮必须保留金属铆钉细节");
assert.ok(finalThemeBlock.includes("text-shadow: 0 1px 0 #000;"), "骑士按钮与摘要只允许硬边文字阴影");
assert.match(finalThemeBlock, /:root\[data-votc-theme="knight"\] \.court-theme-switcher \{[\s\S]*?background: transparent;[\s\S]*?box-shadow: none;/);
assert.match(finalThemeBlock, /:root\[data-votc-theme="knight"\] \.config-header \.court-theme-button \{[\s\S]*?background: transparent;[\s\S]*?box-shadow: none;/);
assert.ok(finalThemeBlock.includes("border-left: 3px solid #344b47;"), "水墨按钮必须使用黛青墨线结构");
assert.ok(finalThemeBlock.includes("background-image: linear-gradient(180deg, #9c4b3d, #7a352e);"), "水墨主按钮必须使用朱砂印章色");
assert.ok(finalThemeBlock.includes("color: #2f4743;\n  text-shadow: none;"), "游牧摘要姓名必须使用清晰深色文字");
assert.ok(finalThemeBlock.includes("color: #f0d69e;\n  text-shadow: 0 1px 0 #000;"), "骑士摘要姓名必须使用无模糊金属文字");
assert.ok(preview.includes('data-theme="parchment">游牧</button>'), "主题预览必须使用当前游牧名称");
assert.ok(preview.includes('data-theme="knight">骑士</button>'), "主题预览必须使用当前骑士名称");
assert.ok(preview.includes('data-theme="ink">水墨</button>'), "主题预览必须使用当前水墨名称");
assert.ok(preview.includes("<button>世界书</button>"), "主题预览必须使用世界书名称");

assert.match(styles, /--votc-style-overlay:/);
assert.match(styles, /--votc-content-overlay:/);
assert.match(finalThemeBlock, /background-image: var\(--votc-style-overlay\), var\(--votc-style-image\)/);
assert.match(finalThemeBlock, /background-image: var\(--votc-content-overlay\), var\(--votc-style-image\)/);
assert.match(finalThemeBlock, /--votc-control-bg:/);
assert.match(finalThemeBlock, /--votc-control-text:/);
assert.match(finalThemeBlock, /url\("\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/image\/草原游牧\.png"\)/);
assert.match(finalThemeBlock, /url\("\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/image\/中世纪骑士\.png"\)/);
assert.match(finalThemeBlock, /url\("\.\.\/\.\.\/\.\.\/\.\.\/\.\.\/image\/中国古典\.png"\)/);
assert.match(styles, /content: "游牧"/);
assert.match(renderer, /jsxRuntimeExports\.jsx\(V95TabIcon, \{ name: "worldbook" \}\), v95Runtime\.t\("legacyUi\.nav\.worldline"\)/, "Worldbook navigation must keep its translated label beside its dedicated icon");
assert.ok(zhLegacyNav.includes('worldline: "世界书"'), "Chinese Worldline navigation label must match its dictionary");
assert.ok(enLegacyNav.includes('worldline: "Worldline"'), "English Worldline navigation label must match its dictionary");

assert.ok(preview.includes('href="resources/app/out/renderer/ui-comfort.css"'), "Preview must load the delivered reading layer");
assert.match(comfort, /--ui-font: "Segoe UI", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif/);
assert.match(comfort, /body \* \{ letter-spacing: 0 !important; \}/);
assert.match(comfort, /font-size: var\(--message-font-size, 17px\)/, "User message font setting must remain authoritative");
assert.match(comfort, /container-type: inline-size/);
assert.match(comfort, /@container \(max-width: 520px\)/, "Narrow panel layout must not depend only on window width");
assert.match(comfort, /:focus-visible/);
assert.match(comfort, /\.worldline-tabs \{\s*flex-wrap: wrap/, "Worldbook tabs must wrap rather than hide offscreen");
assert.match(comfort, /\.config-header \{\s*z-index: 11;\s*pointer-events: none;/, "Header controls must sit above the drag overlay without blocking blank drag space");
assert.match(comfort, /\.config-header > \* \{ pointer-events: auto; \}/, "Header controls must remain clickable");
assert.match(comfort, /\.prompts-view :is\(\.header-row, \.card-header, \.block-header, \.block-title\) \{\s*flex-wrap: wrap;/, "Prompt block controls must not create horizontal overflow in narrow panels");
assert.match(comfort, /\.language-option \.lang-name \{ color: var\(--ui-text\); \}/, "Language names must not retain pale legacy text on light controls");
assert.match(comfort, /\.language-option\.active :is\(\.lang-name, \.lang-code, \.checkmark\) \{\s*color: #f0f3ec;/, "Selected language text must match its filled background");
assert.match(comfort, /\.language-option\.active:hover:not\(:disabled\) \{\s*background: var\(--ui-selected\);/, "Selected language hover must not restore a pale background below white text");
assert.match(comfort, /width: min\(220px, calc\(100vw - 32px\)\);/, "Language menu width must fit its clamped anchor");
const languageAnchor = renderer.match(/left: (Math\.max\(16, Math\.min\(rect\.right - 220, window\.innerWidth - 236\)\))/);
assert.ok(languageAnchor, "Language menu anchor must stay within the viewport");
const positionLanguage = new Function("rect", "window", `return ${languageAnchor[1]};`);
for (const [right, width, expected] of [[80, 540, 16], [1000, 540, 304], [400, 1280, 180], [60, 200, 16]]) {
  assert.equal(positionLanguage({ right }, { innerWidth: width }), expected, "Language menu must clamp both viewport edges");
}
assert.match(comfort, /prefers-reduced-motion: reduce/);
assert.ok(!/font-size:[^;]*\b(?:vw|vh|cqw)\b/.test(comfort), "Reading font size must not shrink with the viewport");
assert.ok(!/background-image:/.test(comfort), "Comfort layer must preserve existing theme artwork");

const luminance = hex => {
  const channels = hex.match(/[\da-f]{2}/gi).map(channel => parseInt(channel, 16) / 255);
  const linear = channels.map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
};
const palette = block => Object.fromEntries(Array.from(block.matchAll(/--ui-([\w-]+): (#[\da-f]{6});/g), match => [match[1], match[2]]));
const palettes = Array.from(comfort.matchAll(/:root\[data-votc-theme(?:="[^"]+")?\] \{([^}]+)\}/g), match => palette(match[1]));
for (const [index, overrides] of palettes.entries()) {
  const colors = { ...palettes[0], ...overrides };
  for (const key of ["text", "muted", "danger", "success", "warning"]) {
    const [light, dark] = [luminance(colors[key]), luminance(colors.surface)].sort((a, b) => b - a);
    assert.ok((light + 0.05) / (dark + 0.05) >= 4.5, `Theme ${index} ${key} must meet 4.5:1 on its solid reading surface`);
  }
  const selectedText = luminance("#f0f3ec"), selectedBackground = luminance(colors.selected);
  assert.ok((selectedText + 0.05) / (selectedBackground + 0.05) >= 4.5, `Theme ${index} selected control must retain readable text`);
}
console.log("UI theme artwork and reading-layer contracts: PASS");
