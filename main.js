const { app, BrowserWindow, globalShortcut, ipcMain, shell, Tray, Menu } = require('electron');
const path = require('path');
const { exec } = require('child_process');

let mainWindow;
let tray;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 800,
        height: 600,
        frame: false,
        transparent: true,
        alwaysOnTop: true,
        skipTaskbar: true,
        show: false,
        center: true,
        resizable: false,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    mainWindow.loadFile('index.html');

    mainWindow.on('blur', () => {
        mainWindow.hide();
    });
}

function createTray() {
    // Note: You might want to add a real icon file (e.g., icon.png) to the project folder
    // For now, it will use a placeholder or system default
    tray = new Tray(path.join(__dirname, 'icon.png')); 
    const contextMenu = Menu.buildFromTemplate([
        { label: 'Show Dashboard', click: () => toggleWindow() },
        { type: 'separator' },
        { label: 'Quit', click: () => app.quit() }
    ]);
    tray.setToolTip('Personal Dashboard');
    tray.setContextMenu(contextMenu);
    
    tray.on('click', () => toggleWindow());
}

function toggleWindow() {
    if (mainWindow.isVisible()) {
        mainWindow.hide();
    } else {
        mainWindow.center();
        mainWindow.show();
        mainWindow.focus();
    }
}

app.whenReady().then(() => {
    createWindow();
    // try { createTray(); } catch(e) { console.log("Tray failed - icon might be missing"); }

    // Register Global Hotkey
    const ret = globalShortcut.register('PageUp', () => {
        toggleWindow();
    });

    if (!ret) {
        console.log('Registration failed');
    }
});

app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') app.quit();
});

// App Launching Logic
ipcMain.on('launch-mode', (event, mode) => {
    console.log(`Launching mode: ${mode}`);
    
    switch (mode) {
        case 'coding':
            // Common Windows paths for these apps
            exec('start cursor');
            exec('start code');
            exec('start wt'); // Windows Terminal
            break;
        case 'social':
            shell.openExternal('whatsapp://');
            exec('start explorer shell:MyComputerFolder');
            break;
        case 'gaming':
            shell.openExternal('steam://');
            // Roblox and Epic usually have URI schemes or specific paths
            shell.openExternal('roblox://');
            exec('start com.epicgames.launcher://');
            break;
        case 'neutral':
            // Just close the dashboard
            break;
    }
    
    mainWindow.hide();
});
