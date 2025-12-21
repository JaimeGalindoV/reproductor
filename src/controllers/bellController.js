const audioService = require('../services/audioService');

const fs = require('fs');     
const path = require('path'); 

const tocarCampanaManual = (req, res) => {
    // Esperamos recibir { "archivo": "campana1.mp3" } en el body

    console.log(req.body)
    const { archivo } = req.body;

    if (!archivo) {
        return res.status(400).json({ error: 'Debes enviar el nombre del archivo' });
    }

    // Llamamos al servicio (no esperamos a que termine de sonar para responder)
    audioService.reproducirArchivo(archivo)
        .catch(err => console.error("Error en segundo plano:", err));

    // Respondemos rápido para que la interfaz no se congele
    res.json({ 
        mensaje: 'Orden recibida, reproduciendo audio...', 
        archivo: archivo 
    });
};

const listarArchivos = (req, res) => {
    const carpetaUploads = path.join(__dirname, '../../uploads');

    fs.readdir(carpetaUploads, (err, archivos) => {
        if (err) {
            return res.status(500).json({ error: 'No se pudo leer la carpeta de archivos' });
        }
        
        // Filtramos para que solo muestre archivos mp3 (opcional pero recomendado)
        const mp3s = archivos.filter(archivo => archivo.endsWith('.mp3'));

        res.json({ archivos: mp3s });
    });
};

module.exports = {
    tocarCampanaManual,
    listarArchivos
};