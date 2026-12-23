# Desktop Command Center

Launch local applications and open desktop destinations from a single Electron window.

**Electron · JavaScript · Windows**

## How it works

The main process creates the dashboard, registers shortcuts and handles commands through Electron IPC. Some commands use Windows application names or URI handlers.

## Run locally

Review the commands in `main.js` before opening the application. Use a Windows environment with Node.js and npm.

```powershell
npm ci
npm start
```

## What to check

Verify the launch targets against programs installed on your machine. Test one harmless shortcut and check that it opens the expected application.

## Scope and limitations

The launcher can start local processes. Keep IPC handlers restricted to explicitly supported actions and remove machine-specific destinations before sharing.
