const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Importamos los dos controladores
const bellController = require('../controllers/bellController');
const filesController = require('../controllers/filesController');

// --- Configuración de Multer (Middleware de subida) ---
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // Leemos la ruta que viene en la URL: /api/archivos?ruta=mi_carpeta
        const rutaRelativa = req.query.ruta || '';
        // "Sanitizamos" la ruta igual que en el controller
        const safePath = path.normalize(rutaRelativa).replace(/^(\.\.[\/\\])+/, '');
        const finalPath = path.join(__dirname, '../../uploads', safePath);

        // Si la carpeta no existe (por seguridad), la creamos al vuelo o damos error
        if (!fs.existsSync(finalPath)){
            fs.mkdirSync(finalPath, { recursive: true });
        }
        
        cb(null, finalPath);
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    }
});

const upload = multer({ 
    storage: storage,
    fileFilter: (req, file, cb) => {
        // Solo aceptamos MP3
        if (file.mimetype === 'audio/mpeg' || file.originalname.endsWith('.mp3')) {
            cb(null, true);
        } else {
            cb(new Error('Solo se permiten archivos MP3'));
        }
    }
});

// --- Rutas de Archivos (filesController) ---
router.get('/archivos', filesController.listarContenido); // Listar
router.post('/archivos', upload.single('audio'), filesController.subirArchivo); 

// Crear carpeta nueva
router.post('/carpetas', filesController.crearCarpeta);

// --- Rutas de Campanas (bellController) ---
router.post('/tocar', bellController.tocarCampanaManual);
router.post('/detener', bellController.detenerAudio);
router.post('/pausar', bellController.pausarAudio); // <--- NUEVO
router.get('/estado', bellController.estadoAudio); // <--- NUEVO (Para ver si está sonando)


module.exports = router;