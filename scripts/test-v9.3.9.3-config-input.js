"use strict";

const assert = require("node:assert/strict");
const events = require("node:events");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = fs.readFileSync(path.join(__dirname, "../src/app/renderer/assets/index-Dn3qWlAB.js"), "utf8").replace(/\r\n/g, "\n");
const appStart = source.indexOf("function App() {");
const appEnd = source.indexOf("\nconst {", appStart);
assert(appStart >= 0 && appEnd > appStart);
const captureStart = source.indexOf("const INTERACTIVE_OVERLAY =");
const captureSource = captureStart < 0 ? "" : source.slice(captureStart, source.indexOf("\nfunction useDraggableResizable", captureStart));

function fixture({ chat = true, overPanel = true } = {}) {
  const state = [chat, true, true];
  let cursor = 0;
  let effects = [];
  const refs = [];
  let textareaFocused = 0;
  const mouseEvents = {};
  let tree;
  const frames = new Map();
  let frameId = 0;
  const captures = [false]; // The settings panel initially captures mouse input.
  const listeners = {};
  const electronAPI = { setIgnoreMouseEvents: value => captures.push(value) };
  for (const name of ["onChatReset", "onToggleSettings", "onHideChat", "onOverlayVisibilityChange"]) {
    electronAPI[name] = callback => { listeners[name] = callback; return () => {}; };
  }
  const context = vm.createContext({
    console: { log() {} },
    window: { electronAPI, localStorage: { getItem: () => null },
      addEventListener(type, callback) { mouseEvents[type] = callback; }, removeEventListener() {} },
    document: { querySelector: () => state[0] ? { focus() { textareaFocused++; } } : null,
      elementFromPoint: () => ({ closest: () => state[2] && overPanel && (state[0] || state[1]) }),
      addEventListener() {}, removeEventListener() {},
      documentElement: { setAttribute() {}, style: { setProperty() {} } } },
    requestAnimationFrame(callback) { const id = ++frameId; frames.set(id, callback); return id; },
    cancelAnimationFrame(id) { frames.delete(id); },
    useConfigStore: selector => selector({ loadSettings() {} }),
    useAppSettings: () => null,
    Chat: "Chat", ConfigPanel: "ConfigPanel",
    reactExports: {
      useState(initial) {
        const index = cursor++;
        if (state[index] === undefined) state[index] = initial;
        return [state[index], next => { state[index] = typeof next === "function" ? next(state[index]) : next; }];
      },
      useRef(initial) {
        const index = cursor++;
        return refs[index] ||= { current: initial };
      },
      useEffect(effect) { effects.push(effect); },
      useLayoutEffect(effect) { effects.push(effect); },
      useCallback: callback => callback
    },
    jsxRuntimeExports: { jsx: (type, props) => ({ type, props }), jsxs: (type, props) => ({ type, props }) }
  });
  vm.runInContext(`${captureSource}\n${source.slice(appStart, appEnd)}\nglobalThis.renderApp = App;`, context);
  function render() {
    cursor = 0;
    effects = [];
    tree = context.renderApp();
    effects.forEach(effect => effect());
  }
  function flush() { for (const [id, callback] of frames) { frames.delete(id); callback(); } }
  render();
  flush();
  mouseEvents.mousemove({ type: "mousemove", clientX: 100, clientY: 200, buttons: 0, target: {
    closest: () => overPanel
  } });
  return { state, captures, listeners, render, flush, mouseEvents,
    get textareaFocused() { return textareaFocused; },
    close(mode) {
      if (mode === "close") tree.props.children.find(child => child?.type === "ConfigPanel").props.onClose();
      else if (mode === "shortcut") listeners.onToggleSettings();
      else tree.props.children.find(child => child?.type === "Chat").props.onToggleConfig();
      render();
      flush();
    } };
}

for (const mode of ["close", "shortcut", "gear"]) {
  const chat = fixture();
  chat.close(mode);
  assert.equal(chat.state[1], false);
  assert.equal(chat.textareaFocused, 1, `${mode}: settings returns focus to the chat textarea`);
  assert.equal(chat.captures.at(-1), false, `${mode}: returning over chat must capture input without another mouse-enter event`);
  const outside = fixture({ overPanel: false });
  outside.close(mode);
  assert.equal(outside.captures.at(-1), true, `${mode}: empty overlay space must remain click-through`);
}
const configOnly = fixture({ chat: false, overPanel: false });
configOnly.close("close");
assert.equal(configOnly.captures.at(-1), true, "closing the only panel must not block the game");
const hidden = fixture();
hidden.listeners.onOverlayVisibilityChange(false);
hidden.render();
hidden.flush();
assert.equal(hidden.captures.at(-1), true, "a hidden overlay must not intercept input");
const rapid = fixture();
rapid.listeners.onToggleSettings();
rapid.render();
rapid.listeners.onToggleSettings();
rapid.render();
rapid.flush();
assert.equal(rapid.state[1], true);
assert.equal(rapid.captures.at(-1), false, "deferred updates must reflect the current panel after rapid toggles");
for (const file of ["src/app/main/main.js", "resources/app/out/main/main.js"]) {
  const main = fs.readFileSync(path.join(__dirname, "..", file), "utf8").replace(/\r\n/g, "\n");
  const start = main.indexOf("const setupFocusMonitoring = (window) => {");
  const end = main.indexOf('\nelectron.app.on("ready"', start);
  assert(start >= 0 && end > start);
  const listeners = new Map();
  const calls = [];
  let pinCalls = 0;
  const window = { isDestroyed: () => false, webContents: { send() {} },
    isAlwaysOnTop: () => pinCalls > 0, setAlwaysOnTop() { pinCalls++; },
    setIgnoreMouseEvents: (...args) => calls.push(args), on: (event, callback) => listeners.set(event, callback) };
  const monitor = { on: (event, callback) => listeners.set(event, callback), start() {} };
  vm.runInNewContext(`${main.slice(start, end)}\nsetupFocusMonitoring(window);`, { window, focusMonitor: monitor });
  listeners.get("overlay-state-changed")(true);
  assert.equal(calls.length, 0, `${file}: activating a full-screen transparent window must not capture the entire desktop`);
  listeners.get("overlay-state-changed")(false);
  assert.equal(calls.at(-1)[0], true);
  listeners.get("overlay-state-changed")(true);
  assert.equal(calls.length, 1, `${file}: returning from another app must leave panel hit-testing to the renderer`);
  listeners.get("focus")();
  listeners.get("focus")();
  assert.equal(pinCalls, 1, `${file}: focus changes must not repeatedly change native window z-order`);
}
for (const file of ["../src/app/main/window-manager", "../resources/app/out/main/window-manager"]) {
  const windowManager = require(file);
  let windowOptions;
  class FakeWindow {
    constructor(options) { windowOptions = options; }
    setIgnoreMouseEvents() {}
    loadFile() {}
  }
  windowManager.createChatWindow({ electron: {
    screen: { getPrimaryDisplay: () => ({ workArea: { x: 0, y: 0, width: 1600, height: 900 } }) },
    BrowserWindow: FakeWindow, ipcMain: { on() {} }
  }, preloadPath: "preload.js", rendererPath: "index.html" });
  assert.equal(windowOptions.webPreferences.backgroundThrottling, false, `${file}: an unfocused game overlay must keep processing panel input updates`);
  assert.equal(windowOptions.webPreferences.contextIsolation, true);
  assert.equal(windowOptions.webPreferences.nodeIntegration, false);
}
async function verifyForegroundTransitions(file) {
  const module = { exports: {} };
  let time = 0;
  let sample;
  const source = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
  vm.runInNewContext(source, { module, process, Date: { now: () => time }, console: { log() {} } });
  const FocusMonitor = module.exports.createFocusMonitor({ events, activeWin: async () => sample,
    electron: { app: { isPackaged: true, getName: () => "VOTC" } } });
  const monitor = new FocusMonitor();
  const transitions = [];
  monitor.on("overlay-state-changed", state => transitions.push(state));
  const poll = async (name) => {
    time += 500;
    sample = name ? { owner: { name } } : null;
    await monitor.checkActiveWindow();
  };
  await poll("ck3.exe");
  await poll("TextInputHost.exe");
  await poll("VOTC");
  assert.deepEqual(transitions, [true], `${file}: a transient input host must not hide the active overlay`);
  await poll("Other app");
  await poll(null);
  await poll("Other app");
  assert.deepEqual(transitions, [true], "an unavailable sample breaks the sequence of foreign foreground observations");
  await poll("Other app");
  await poll("VOTC");
  assert.deepEqual(transitions, [true, false, true], "real switches still hide the overlay and return immediately");
}

(async () => {
  for (const file of ["src/app/main/app/focus-monitor.js", "resources/app/out/main/app/focus-monitor.js"]) {
    await verifyForegroundTransitions(file);
  }
  console.log("V9.3.9.3 config return input: PASS (input focus, click-through and stable foreground transitions)");
})().catch(error => { console.error(error); process.exitCode = 1; });
