const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('fs');
const path = require('path');

const archivo = path.join(__dirname, 'datos.json');

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.loadFile('index.html');
};

app.whenReady().then(() => {
  createWindow();
});


ipcMain.on('guardar-datos', (event, datos) => {

  let historial = [];


  try {
    if (fs.existsSync(archivo)) {
      const contenido = fs.readFileSync(archivo, 'utf-8');
      historial = JSON.parse(contenido);


      if (!Array.isArray(historial)) {
        historial = [];
      }
    }
  } catch (error) {
    historial = [];
  }


  historial.push(datos);

  
  fs.writeFileSync(archivo, JSON.stringify(historial, null, 2));

  console.log("Datos guardados correctamente");
});


ipcMain.handle('obtener-historial', () => {
  try {
    if (fs.existsSync(archivo)) {
      const contenido = fs.readFileSync(archivo, 'utf-8');
      return JSON.parse(contenido);
    }
  } catch (error) {
    return [];
  }

  return [];
});