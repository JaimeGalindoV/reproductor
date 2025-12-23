const path = require('path');
const fs = require('fs');

const UPLOADS_ROOT = path.join(__dirname, '../../uploads');

// Función auxiliar para evitar "salir" de la carpeta uploads (seguridad)
const obtenerRutaSegura = (rutaSolicitada = '') => {
    // Normalizamos y quitamos intentos de subir directorios (..)
    const safe = path.normalize(rutaSolicitada).replace(/^(\.\.[\/\\])+/, '');
    return path.join(UPLOADS_ROOT, safe);
};

// GET /api/archivos?ruta=subcarpeta
const listarContenido = (req, res) => {
    const rutaRelativa = req.query.ruta || '';
    const rutaAbsoluta = obtenerRutaSegura(rutaRelativa);

    if (!fs.existsSync(rutaAbsoluta)) {
        return res.status(404).json({ error: 'La carpeta no existe' });
    }

    fs.readdir(rutaAbsoluta, { withFileTypes: true }, (err, items) => {
        if (err) {
            return res.status(500).json({ error: 'Error leyendo carpeta' });
        }

        // Separamos y formateamos la respuesta
        const contenido = items.map(item => {
            return {
                nombre: item.name,
                tipo: item.isDirectory() ? 'carpeta' : 'archivo',
                // Para reproducir, necesitamos la ruta completa relativa a uploads
                rutaCompleta: path.join(rutaRelativa, item.name).replace(/\\/g, '/')
            };
        });

        // Opcional: Filtrar para que solo salgan carpetas y mp3
        const filtrado = contenido.filter(i => i.tipo === 'carpeta' || i.nombre.endsWith('.mp3'));

        res.json({ rutaActual: rutaRelativa, contenido: filtrado });
    });
};

// POST /api/carpetas
const crearCarpeta = (req, res) => {
    const { nombre, rutaPadre } = req.body;
    // rutaPadre es donde estamos parados actualmente
    const rutaFinal = obtenerRutaSegura(path.join(rutaPadre || '', nombre));

    try {
        if (!fs.existsSync(rutaFinal)) {
            fs.mkdirSync(rutaFinal, { recursive: true });
            res.json({ mensaje: 'Carpeta creada' });
        } else {
            res.status(400).json({ error: 'La carpeta ya existe' });
        }
    } catch (error) {
        res.status(500).json({ error: 'No se pudo crear la carpeta' });
    }
};

// POST /api/archivos
const subirArchivo = (req, res) => {
    // Si llegamos aquí, Multer ya hizo su trabajo y guardó el archivo
    if (!req.file) {
        return res.status(400).json({ error: 'No se subió ningún archivo o no es MP3' });
    }

    console.log(`✅ Archivo subido: ${req.file.originalname}`);
    
    res.status(201).json({ 
        mensaje: 'Archivo subido con éxito', 
        archivo: req.file.originalname 
    });
};

module.exports = {
    listarContenido,
    crearCarpeta,
    subirArchivo
};