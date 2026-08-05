# 🐾 Pet Adoptions API & Portal Web - Adopción de Mascotas

¡Bienvenido a la **Plataforma de Adopción de Mascotas**! Este proyecto implementa una solución completa desarrollada en **Node.js, Express y MongoDB**, que incluye una API REST profesional, documentación OpenAPI/Swagger, generador de datos mock, suite de pruebas automatizadas con Jest/Supertest y una **interfaz web (UI) moderna e interactiva**.

---

## 🌟 Características Principales

- **🐱 Catálogo de Mascotas (`/api/pets`)**: CRUD completo de mascotas con filtrado por especie, edad y estado de adopción.
- **❤️ Módulo de Adopciones (`/api/adoptions`)**: Registro y vinculación de adopciones entre usuarios y mascotas.
- **✨ Generador de Mocks (`/api/mocks`)**: Endpoint para simular y poblar masivamente usuarios y mascotas de prueba.
- **🔐 Autenticación JWT (`/api/auth`)**: Registro, inicio de sesión y gestión de roles (`user` / `admin`).
- **📖 Documentación Swagger (`/api`)**: Especificación OpenAPI 3.0 interactiva para explorar la API.
- **🎨 Interfaz Web (Portal de Adopción)**: Dashboard interactivo responsivo construido con HTML5/CSS3 moderno (Glassmorphism, animaciones y notificaciones).
- **🧪 Suite de Testing**: Pruebas unitarias e integrales con **Jest** y **Supertest**.

---

## 🚀 Inicio Rápido

### 1. Instalación de dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
Crea un archivo `.env` tomando como base `.env.example`:
```env
PORT=8080
MONGO_URI=mongodb://localhost:27017/pet_adoptions_db
JWT_SECRET=supersecreto_adopcion_2026
NODE_ENV=development
```

### 3. Ejecutar servidor de desarrollo
```bash
npm run dev
```

El servidor estará corriendo en **`http://localhost:8080`**.

- **Portal Web de Adopción**: `http://localhost:8080/`
- **Documentación Swagger**: `http://localhost:8080/api`

---

## 🧪 Pruebas Automatizadas (Jest)

Ejecuta la suite de pruebas unitarias e integrales:
```bash
npm test
```

Para generar reporte de cobertura de código:
```bash
npm run test:coverage
```

---

## 📦 Semilla de Datos (Database Seeding)

Para reiniciar y poblar la base de datos con usuarios y mascotas iniciales:
```bash
npm run seed
```

---

## 📌 Endpoints Principales de la API

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| `GET` | `/api/pets` | Obtener catálogo de mascotas | Público |
| `POST` | `/api/pets` | Registrar nueva mascota | Autenticado |
| `PUT` | `/api/pets/:pid` | Actualizar datos de mascota | Admin |
| `DELETE` | `/api/pets/:pid` | Eliminar mascota | Admin |
| `GET` | `/api/adoptions` | Listar todas las adopciones | Público |
| `POST` | `/api/adoptions/:uid/:pid` | Procesar adopción de mascota por usuario | Público / Autenticado |
| `GET` | `/api/mocks/mockingpets` | Generar mascotas mock en memoria | Público |
| `GET` | `/api/mocks/mockingusers` | Generar usuarios mock en memoria | Público |
| `POST` | `/api/mocks/generateData` | Generar e insertar N usuarios y M mascotas | Público |
| `POST` | `/api/auth/register` | Registrar un nuevo usuario | Público |
| `POST` | `/api/auth/login` | Iniciar sesión y obtener token JWT | Público |
