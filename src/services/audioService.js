const path = require('path');
const fs = require('fs');

// 1. Detección de sistema y carga de librería adecuada
const isWindows = process.platform === 'win32';
let playerLinux;
let playerWindows;

if (isWindows) {
    // En Windows usamos sound-play (no requiere instalar nada extra)
    playerWindows = require('sound-play');
} else {
    // En Linux usamos play-sound configurado para mpg123
    // Nota: En tu servidor Linux deberás instalar: sudo apt-get install mpg123
    playerLinux = require('play-sound')({ player: 'mpg123' });
}

const reproducirArchivo = (nombreArchivo) => {
    return new Promise((resolve, reject) => {

        // 2. Construye la ruta absoluta
        // __dirname apunta a src/services, así que bajamos dos niveles a uploads
        const rutaAudio = path.join(__dirname, '../../uploads', nombreArchivo);

        console.log("📂 Buscando en:", rutaAudio);

        // 3. Verificación de existencia
        if (!fs.existsSync(rutaAudio)) {
            console.error("❌ El archivo NO existe en la ruta especificada.");
            // Resolvemos o rechazamos según prefieras manejar el error visualmente
            return reject("Archivo no encontrado");
        } 
        
        console.log("✅ Archivo encontrado, reproduciendo...");

        // 4. Reproducción según el sistema
        if (isWindows) {
            // --- Lógica para WINDOWS (sound-play devuelve una Promesa) ---
            playerWindows.play(rutaAudio)
                .then(() => {
                    console.log("🎵 Audio terminado (Windows)");
                    resolve('Reproducción terminada');
                })
                .catch((err) => {
                    console.error("❌ Error de audio (Windows):", err);
                    reject(err);
                });

        } else {
            // --- Lógica para LINUX (play-sound usa Callbacks) ---
            playerLinux.play(rutaAudio, (err) => {
                if (err) {
                    console.error("❌ Error de audio (Linux):", err);
                    reject(err);
                } else {
                    console.log("🎵 Audio terminado (Linux)");
                    resolve('Reproducción terminada');
                }
            });
        }
    });
};

module.exports = {
    reproducirArchivo
};