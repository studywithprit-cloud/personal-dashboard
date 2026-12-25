const { app, BrowserWindow, globalShortcut, ipcMain, shell } = require("electron");
const { execFile } = require("node:child_process");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
const { launch } = require("./modes");
const home = pathToFileURL(path.join(__dirname, "index.html")).href;
let win;

function createWindow() {
  win = new BrowserWindow({
    width: 820, height: 760, title: "Command Center",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: false, contextIsolation: true, sandbox: true
    }
  });
  win.webContents.setWindowOpenHandler(() => ({action:"deny"}));
  win.webContents.on("will-navigate", event => event.preventDefault());
  win.loadURL(home);
  win.on("closed", () => { win = null; });
}

function openProgram(target) {
  if (target.includes("://")) return shell.openExternal(target);
  return new Promise((resolve,reject) => {
    const child = execFile(target, [], {windowsHide:false});
    child.once("error", reject);
    child.once("spawn", resolve);
  });
}

ipcMain.handle("launch-mode", async (event, mode) => {
  if (!win || event.sender !== win.webContents || event.senderFrame !== win.webContents.mainFrame ||
      event.senderFrame.url !== home) throw new Error("Unknown source");
  if (mode === "neutral") {
    win.minimize();
    return "Minimized";
  }
  if (process.platform !== "win32") return "App launching requires Windows.";
  return launch(mode, openProgram);
});

app.whenReady().then(() => {
  createWindow();
  globalShortcut.register("CommandOrControl+Shift+Space", () => {
    if (!win) createWindow();
    win.restore();
    win.show();
    win.focus();
  });
  app.on("activate", () => { if (!win) createWindow(); });
});
app.on("will-quit", () => globalShortcut.unregisterAll());
app.on("window-all-closed", () => app.quit());
