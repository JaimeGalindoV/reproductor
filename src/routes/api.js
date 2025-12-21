const express = require('express');
const router = express.Router();
const bellController = require('../controllers/bellController');

// Definición de ruta: POST /api/tocar
router.post('/tocar', bellController.tocarCampanaManual);
router.get('/archivos', bellController.listarArchivos);


module.exports = router;