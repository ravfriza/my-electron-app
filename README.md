# My Electron App

A simple desktop application built with Electron that demonstrates file operations, system information display, and native dialog functionality.

## Features

- 📝 **Text File Management**: Append text content to a local file (`text.txt`)
- 📖 **File Reading**: Read and display file contents in the console
- 📂 **File Dialog**: Open native file picker dialog to select files
- 💻 **System Information**: Display Chrome, Node.js, Electron versions and OS platform
- 🔒 **Secure IPC Communication**: Uses Electron's context isolation and preload scripts

## Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- npm (comes with Node.js)

## Installation

1. Clone the repository or download the project files

2. Navigate to the project directory:
   ```bash
   cd my-electron-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Running the Application

Start the Electron app with:

```bash
npm start
```

### Application Features

1. **View System Information**
   - Upon launching, the app displays system information including Chrome, Node.js, Electron versions, and the operating system platform.

2. **Append Text to File**
   - Enter text in the input field
   - Click the "Submit" button
   - The text will be appended to `text.txt` with a newline
   - Check the console to see the updated file content

3. **Open File Dialog**
   - Click the "Open a File" button
   - A native file picker dialog will appear
   - Select a file to display its path in the application

## Project Structure

```
my-electron-app/
├── main.js          # Main process (Electron entry point)
├── preload.js       # Preload script for secure IPC communication
├── renderer.js      # Renderer process (UI logic)
├── index.html       # Application HTML structure
├── text.txt         # Text file for read/write operations
├── package.json     # Project metadata and dependencies
└── .gitignore       # Git ignore rules
```

### File Descriptions

- **main.js**: Handles the main Electron process, creates the browser window, and manages IPC handlers for file operations and dialogs
- **preload.js**: Exposes secure APIs to the renderer process via `contextBridge`
- **renderer.js**: Contains the frontend logic for handling user interactions
- **index.html**: The main user interface of the application

## Technologies Used

- **Electron** (v38.3.0): Framework for building cross-platform desktop applications
- **Node.js**: JavaScript runtime for file system operations
- **ES Modules**: Modern JavaScript module system

## Available Scripts

- `npm start`: Launch the Electron application
- `npm test`: Run tests (currently not configured)

## Security Features

This application implements Electron security best practices:
- Content Security Policy (CSP) headers
- Context isolation enabled
- Preload scripts for secure IPC communication
- No `nodeIntegration` in the renderer process

## IPC Communication

The app uses the following IPC channels:

- `readFile`: Reads content from `text.txt`
- `appendFile`: Appends new content to `text.txt`
- `dialog:openFile`: Opens a native file selection dialog

## Development Notes

- The app uses ES modules (`"type": "module"` in package.json)
- File operations target `text.txt` in the root directory
- The application window is 800x600 pixels by default

## License

ISC

## Contributing

Feel free to submit issues and enhancement requests!

---

**Note**: This is a learning/demo project showcasing basic Electron functionality including IPC communication, file operations, and native dialogs.