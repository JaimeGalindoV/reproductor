const audioService = require('../services/audioService');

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


module.exports = {
    tocarCampanaManual
};