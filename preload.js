const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron,
  os: () => process.platform,
  ping: () => ipcRenderer.invoke('ping'),
  readFile: () => ipcRenderer.invoke('readFile'),
  appendFile: (content) => ipcRenderer.send('appendFile', content),
  openFile: () => ipcRenderer.invoke('dialog:openFile')
});
