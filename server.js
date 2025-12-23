const express = require('express');
const cors = require('cors');
const apiRoutes = require('./src/routes/api');
const path = require('path');
const audioService = require('./src/services/audioService'); // <--- Importar

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors()); // Permite conexiones externas
app.use(express.json()); // Permite leer JSON en el body

audioService.conectar().then(() => {
    console.log('Sistema de Audio listo 🎵');
});

// Rutas
app.use('/api', apiRoutes);
app.use(express.static(path.join(__dirname, 'public')));

// Servir archivos estáticos (opcional, por si quieres probar los mp3 desde el navegador)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


app.listen(PORT, () => {
    console.log(`
    🔔 Servidor de Campanas Iniciado
    --------------------------------
    modo: ${process.platform}
    url:  http://localhost:${PORT}
    --------------------------------
    `);
});