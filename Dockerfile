# Etapa 1: Construcción (Builder)
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
# Instalamos todas las dependencias (incluyendo las de desarrollo para tests)
RUN npm ci
COPY . .

# Etapa 2: Producción (Final)
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./

RUN npm ci --omit=dev

COPY --from=builder /app/src ./src

EXPOSE 8080
ENV NODE_ENV=production
CMD ["npm", "run", "start"]