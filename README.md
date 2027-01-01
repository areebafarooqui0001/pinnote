# PinNote
A small always-on-top notes window for Windows, built with Electron and TypeScript.

- Ctrl+Shift+Space hides or shows it; Ctrl+Shift+X lets clicks pass through.
- Notes, opacity and window position are saved on your computer. Nothing is sent anywhere.

## Run
`npm install`, then `npm start`. Tests: `npm test`. Installer: `npm run dist`.

## Release
Push a tag such as `v0.1.0`; GitHub Actions tests, builds the Windows installer and publishes it.

The installer is not code-signed, so Windows SmartScreen shows a warning on first run.
