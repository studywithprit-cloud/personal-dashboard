const {contextBridge, ipcRenderer} = require("electron");
contextBridge.exposeInMainWorld("dashboard", {
  launch: mode => ipcRenderer.invoke("launch-mode", mode)
});
