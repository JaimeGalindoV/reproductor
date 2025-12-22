# Usamos una imagen de Node.js oficial
FROM node:18-alpine

# Instalamos mpg123 y utilidades de audio del sistema (CRUCIAL para Linux)
RUN apt-get update && apt-get install -y \
    mpg123 \
    alsa-utils \
    && rm -rf /var/lib/apt/lists/*

# Crear directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias de Node
RUN npm install --production

# Copiar el resto del código
COPY . .

# Exponer el puerto interno (tu server.js usa el 3000 por defecto)
EXPOSE 3000

# Comando para iniciar
CMD ["node", "start"]