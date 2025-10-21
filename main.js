import { app, BrowserWindow, dialog, ipcMain } from "electron/main";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as fs from "fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  win.loadFile("index.html");
};

const handleAppendFile = async (event, content) => {
  try {
    const newText = `\n${content}`;
    await fs.appendFile('text.txt', newText)
    console.log("content appended!");
  } catch (err) {
    console.error("Error appending file:", err);
  }
};

const handleFileOpen = async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog()
  if(!canceled) {
    return filePaths[0]
  }
}

app.whenReady().then(() => {
  ipcMain.on("appendFile", handleAppendFile);
  ipcMain.handle("dialog:openFile", handleFileOpen)

  ipcMain.handle("readFile", async () => {
    try {
      const data = await fs.readFile("text.txt", "utf8");
      console.log(data);
      return data;
    } catch (err) {
      console.error("Error reading the file: ", err);
    }
  });
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
