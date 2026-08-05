# Etapa 1: Dependencias e Instalación
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci 

# Copia de artefactos e instalación limpia desde la etapa previa
COPY . .

# Exposición del puerto de la aplicación
EXPOSE 8080

ENV NODE_ENV=production

# Comando de inicio del contenedor
CMD ["npm", "run", "start"]
