import { app, BrowserWindow, globalShortcut, ipcMain, Menu, screen } from 'electron';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { clampOpacity, parseSettings, Settings } from './settings';

let win: BrowserWindow | undefined;
let settings: Settings;
let clickThrough = false;
const file = () => path.join(app.getPath('userData'), 'settings.json');
const save = () => fs.writeFileSync(file(), JSON.stringify(settings));

function load(): Settings {
  try { return parseSettings(fs.readFileSync(file(), 'utf8')); } catch { return parseSettings('{}'); }
}

/** A saved position can point at a monitor that has since been unplugged. */
function onScreen(x: number, y: number) {
  return screen.getAllDisplays().some(({ workArea: a }) => x >= a.x && x < a.x + a.width && y >= a.y && y < a.y + a.height);
}

function createWindow() {
  const { x, y, width, height, opacity } = settings;
  const position = x !== undefined && y !== undefined && onScreen(x, y) ? { x, y } : {};
  win = new BrowserWindow({
    ...position, width, height, minWidth: 240, minHeight: 160,
    frame: false, alwaysOnTop: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js') },
  });
  win.setOpacity(opacity);
  win.loadFile(path.join(__dirname, '..', 'src', 'index.html'));
  win.on('close', () => { Object.assign(settings, win!.getBounds()); save(); });
}

function toggleClickThrough() {
  clickThrough = !clickThrough;
  win?.setIgnoreMouseEvents(clickThrough);
  win?.webContents.send('click-through', clickThrough);
}

if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => win?.show());
  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    settings = load();
    ipcMain.handle('load', () => settings);
    ipcMain.on('text', (_e, text: unknown) => { if (typeof text === 'string') { settings.text = text; save(); } });
    ipcMain.on('opacity', (_e, value: unknown) => { settings.opacity = clampOpacity(value); win?.setOpacity(settings.opacity); save(); });
    ipcMain.on('quit', () => app.quit());
    createWindow();
    globalShortcut.register('CommandOrControl+Shift+Space', () => (win?.isVisible() ? win.hide() : win?.show()));
    globalShortcut.register('CommandOrControl+Shift+X', toggleClickThrough);
  });
  app.on('will-quit', () => globalShortcut.unregisterAll());
  app.on('window-all-closed', () => app.quit());
}
