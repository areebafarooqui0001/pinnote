import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('pinnote', {
  load: () => ipcRenderer.invoke('load'),
  saveText: (text: string) => ipcRenderer.send('text', text),
  setOpacity: (value: number) => ipcRenderer.send('opacity', value),
  quit: () => ipcRenderer.send('quit'),
  onClickThrough: (cb: (on: boolean) => void) => ipcRenderer.on('click-through', (_e, on) => cb(on)),
});
