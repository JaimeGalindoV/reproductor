const audioService = require('../services/audioService');

const tocarCampanaManual = async (req, res) => {
    // Esperamos recibir { "archivo": "campana1.mp3" } en el body

    console.log(req.body)

    const { archivo } = req.body;

    if (!archivo) {
        return res.status(400).json({ error: 'Debes enviar el nombre del archivo' });
    }
    try {
        await audioService.reproducirArchivo(archivo);
        res.json({ mensaje: `Reproduciendo ${archivo}` });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
};

const pausarAudio = async (req, res) => {
    await audioService.pausar();
    res.json({ mensaje: 'Pausado/Reanudado' });
};

const detenerAudio = async (req, res) => {
    await audioService.detener();
    res.json({ mensaje: 'Detenido' });
};

const estadoAudio = async (req, res) => {
    const estado = await audioService.obtenerEstado();
    res.json(estado);
};

module.exports = {
    tocarCampanaManual,
    pausarAudio,
    detenerAudio,
    estadoAudio
};