const express = require('express');
const router = express.Router();
const bellController = require('../controllers/bellController');

// Definición de ruta: POST /api/tocar
router.post('/tocar', bellController.tocarCampanaManual);

// Aquí agregaremos luego la ruta de subida de archivos
// router.post('/subir', ...);

module.exports = router;