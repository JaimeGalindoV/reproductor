const mpdApi = require('mpd-api');

// Configuración de conexión (toma las variables de entorno de Docker o usa defaults)
const config = {
    host: process.env.MPD_HOST || 'localhost',
    port: process.env.MPD_PORT || 6600
};

let client = null;

// Función para conectar (se llama al iniciar)
const conectar = async () => {
    try {
        client = await mpdApi.connect(config);
        console.log("✅ Conectado a MPD Server");
    } catch (err) {
        console.error("❌ Error conectando a MPD:", err);
    }
};

// Acciones de Reproducción
const reproducirArchivo = async (nombreArchivo) => {
    if (!client) await conectar();

    try {
        // 1. Actualizar la base de datos de MPD (para que encuentre el archivo nuevo)
        await client.api.db.update();
        
        // 2. Limpiar la lista de reproducción actual
        await client.api.queue.clear();
        
        // 3. Agregar el archivo y reproducir
        await client.api.queue.add(nombreArchivo);
        await client.api.playback.play();
        
        return "Reproduciendo";
    } catch (err) {
        console.error("Error MPD Play:", err);
        throw err;
    }
};

const pausar = async () => {
    if (!client) await conectar();
    // Alterna entre pausa y play
    await client.api.playback.pause(); 
};

const reanudar = async () => {
    if (!client) await conectar();
    await client.api.playback.resume();
};

const detener = async () => {
    if (!client) await conectar();
    await client.api.playback.stop();
};

const obtenerEstado = async () => {
    if (!client) await conectar();
    return await client.api.status.get();
};

module.exports = {
    conectar,
    reproducirArchivo,
    pausar,
    reanudar,
    detener,
    obtenerEstado
};