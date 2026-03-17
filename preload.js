const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  guardarDatos: (datos) => ipcRenderer.send('guardar-datos', datos),
  obtenerHistorial: () => ipcRenderer.invoke('obtener-historial')
});