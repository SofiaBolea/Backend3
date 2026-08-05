# 🐾 Pet Adoptions API

¡Bienvenido a la **API de Adopción de Mascotas**! Este proyecto es un servicio de backend desarrollado en **Node.js, Express y MongoDB (Mongoose)**. Está diseñado para gestionar un catálogo de mascotas en adopción, solicitudes de adopción de usuarios, generación de datos ficticios (mocking) y documentación interactiva.

---

## 🛠️ Tecnologías y Herramientas utilizadas

*   **Entorno de ejecución**: [Node.js](https://nodejs.org/) (ES Modules)
*   **Framework Web**: [Express](https://expressjs.com/)
*   **Base de datos**: [MongoDB](https://www.mongodb.com/) con el ODM [Mongoose](https://mongoosejs.com/)
*   **Documentación**: [Swagger UI / OpenAPI 3.0](https://swagger.io/)
*   **Autenticación**: JSON Web Tokens ([JWT](https://jwt.io/)) y contraseñas seguras con `bcryptjs`
*   **Pruebas**: [Jest](https://jestjs.io/) y [Supertest](https://github.com/ladjs/supertest)
*   **Contenedores**: [Docker](https://www.docker.com/)

---

## 📁 Estructura del Proyecto

El proyecto sigue una arquitectura de capas bien organizada para el backend:

```text
pet-adoptions-api/
├── src/                      # Código fuente principal de la aplicación
│   ├── app.js                # Configuración de Express, middlewares y mapeo de rutas
│   ├── server.js             # Punto de entrada de la app (inicia base de datos y escucha HTTP)
│   ├── config/               # Configuraciones generales (conexión a DB, variables de entorno)
│   ├── controllers/          # Controladores (procesamiento de peticiones y respuestas HTTP)
│   ├── docs/                 # Configuración y esquemas de Swagger / OpenAPI
│   ├── middleware/           # Middlewares de Express (autenticación, logger, manejador de errores)
│   ├── models/               # Modelos y esquemas de Mongoose para MongoDB
│   ├── public/               # Archivos frontend estáticos (HTML, CSS y JS del portal)
│   ├── repositories/         # Patrón Repository para abstraer consultas a la base de datos
│   ├── routes/               # Enrutadores de Express (mapeo de URLs a controladores)
│   ├── scripts/              # Scripts utilitarios (ej. seed.js para poblar datos de prueba)
│   ├── services/             # Servicios con la lógica de negocio del proyecto
│   └── utils/                # Clases y funciones auxiliares (logger Winston, hashing de claves)
├── test/                     # Suite de pruebas unitarias y de integración con Jest
├── Dockerfile                # Instrucciones para la contenedorización de la aplicación
├── .dockerignore             # Archivos y carpetas excluidos de la compilación de Docker
├── .env.example              # Plantilla base para variables de entorno del sistema
├── .gitignore                # Archivos y directorios excluidos en el repositorio Git
└── package.json              # Configuración de NPM, dependencias instaladas y scripts de ejecución
```

---

## ⚙️ Requisitos Previos

Antes de comenzar, asegúrate de tener instalado en tu sistema:
1.  **Node.js** (versión 18 o superior recomendada).
2.  **MongoDB** (en ejecución local en el puerto `27017` o una cuenta en MongoDB Atlas).
3.  **Docker** (opcional, si deseas correr la app en contenedores).

---

## 🚀 Instalación y Configuración Local

Sigue estos pasos para levantar el proyecto en tu entorno local:

### 1. Clonar el repositorio e instalar dependencias
Entra al directorio del proyecto desde tu terminal e instala los paquetes de npm:
```bash
npm install
```

### 2. Configurar variables de entorno
Crea un archivo llamado `.env` en la raíz de tu proyecto basándote en el archivo de ejemplo `.env.example`:
```env
NODE_ENV=development
PORT=8080
LOG_LEVEL=debug
DATABASE_URL=mongodb://localhost:27017/pet_adoptions
MONGO_URI_TEST=mongodb://localhost:27017/pet_adoptions_test
JWT_SECRET=supersecret_key_change_in_production
TIMEOUT_MS=5000
```
*(Nota: Si usas una base de datos local de MongoDB, asegúrate de que el servicio esté corriendo en tu puerto predeterminado `27017` antes de levantar la app).*

### 3. Cargar la base de datos con datos semilla (Seeding)
El proyecto incluye un script preparado para limpiar colecciones antiguas y poblar la base de datos con usuarios y mascotas de prueba para que puedas empezar a probar de inmediato:
```bash
npm run seed
```

### 4. Iniciar el servidor en modo desarrollo
Corre la aplicación localmente con reinicio automático ante cualquier cambio de archivos:
```bash
npm run dev
```
El servidor se iniciará y estará escuchando en la dirección: **`http://localhost:8080`** (o en el puerto definido en tu `.env`).

---

## 📖 Documentación Interactiva de la API (Swagger)

Puedes explorar todos los endpoints interactivos de la API, ver sus esquemas de datos esperados y realizar peticiones directamente desde la UI de Swagger en tu navegador:

*   **Swagger UI**: `http://localhost:8080/api/api-docs` (Disponible en entornos no-productivos).
*   **Especificación OpenAPI JSON**: `http://localhost:8080/api/api-docs.json`

> [!TIP]
> En la parte superior derecha de la interfaz de Swagger verás un botón **Authorize 🔓**. Presiónalo y coloca tu token Bearer JWT (`Bearer <tu_token_aqui>`) obtenido desde el endpoint de `/api/auth/login` para habilitar el consumo de los endpoints protegidos.

---

## 📌 Principales Endpoints de la API

La API cuenta con los siguientes módulos de rutas principales:

| Método | Ruta | Descripción | Requiere Autenticación |
| :--- | :--- | :--- | :---: |
| **`GET`** | `/api/health` | Estado del servicio (healthcheck) | ❌ No |
| **`GET`** | `/api/metrics` | Obtiene el uptime y métricas de memoria del servidor (Solo Dev) | ❌ No |
| **`GET`** | `/api/debug/info` | Diagnóstico de variables de entorno y variables internas (Solo Dev) | ❌ No |
| **`POST`** | `/api/auth/register` | Registro de un nuevo usuario | ❌ No |
| **`POST`** | `/api/auth/login` | Login y obtención del token JWT | ❌ No |
| **`GET`** | `/api/auth/current` | Retorna los datos del usuario autenticado actual | ✔️ Bearer JWT |
| **`GET`** | `/api/users` | Listar todos los usuarios | ✔️ Admin |
| **`POST`** | `/api/users` | Registrar un nuevo usuario | ✔️ Admin |
| **`GET`** | `/api/users/:id` | Obtener el detalle de un usuario por su ID | ✔️ Admin |
| **`PUT`** | `/api/users/:id` | Modificar un usuario existente | ✔️ Admin |
| **`DELETE`** | `/api/users/:id` | Eliminar un usuario existente | ✔️ Admin |
| **`GET`** | `/api/pets` | Listar todas las mascotas del catálogo | ✔️ Bearer JWT |
| **`POST`** | `/api/pets` | Registrar una nueva mascota | ✔️ Admin |
| **`GET`** | `/api/pets/:id` | Obtener el detalle de una mascota por su ID | ✔️ Bearer JWT |
| **`PUT`** | `/api/pets/:id` | Actualizar los datos de una mascota por su ID | ✔️ Admin |
| **`DELETE`** | `/api/pets/:id` | Eliminar una mascota por su ID | ✔️ Admin |
| **`POST`** | `/api/adoptions/:uid/:pid` | Registrar la adopción de una mascota (`:pid`) por un usuario (`:uid`) | ✔️ Bearer JWT |
| **`GET`** | `/api/mocks/mockingpets` | Genera y muestra mascotas de prueba en memoria | ❌ No |
| **`GET`** | `/api/mocks/mockingusers` | Genera y muestra usuarios de prueba en memoria | ❌ No |
| **`POST`** | `/api/mocks/generateData` | Inserta $N$ usuarios y $M$ mascotas generados en la DB | ❌ No |

---

## 🛡️ Middlewares Implementados y Seguridad

*   **Identificador de Petición (`X-Request-ID`)**: Cada respuesta HTTP incluye una cabecera única generada aleatoriamente mediante UUID, permitiendo realizar el rastreo completo de la petición a lo largo de los logs.
*   **Políticas de Caché (`Cache-Control`)**: Middleware que agrega automáticamente cabeceras para prevenir que navegadores o servidores proxy guarden en caché respuestas con datos dinámicos sensibles de la API.
*   **Normalización de Errores**: Todo error interceptado por Express es capturado por un middleware centralizado que registra el stack trace en Winston y retorna al usuario una respuesta en formato JSON homogéneo en español:
    ```json
    {
      "status": "error",
      "message": "Mensaje descriptivo del error en español."
    }
    ```

---

## 🧪 Pruebas Automatizadas (Jest)

El proyecto cuenta con suites de test unitarios y de integración para garantizar el funcionamiento correcto de los enrutadores y controladores.

*   **Ejecutar todos los tests**:
    ```bash
    npm test
    ```
*   **Ejecutar pruebas con reporte de cobertura de código**:
    ```bash
    npm run test:coverage
    ```

> [!NOTE]
> Las pruebas de integración se conectan automáticamente a MongoDB antes de empezar cada suite usando los hooks `beforeAll` y `afterAll` configurados en Jest. Si el servidor de bases de datos local no estuviese disponible, la suite se auto-recupera implementando un fallback seguro hacia persistencia Mock en memoria para que las pruebas pasen sin lanzar excepciones del proceso.

---

## 🐳 Despliegue con Docker

Si prefieres ejecutar el servidor de la API aislado en un contenedor:

### 1. Construir la imagen de Docker
```bash
docker build -t sbolea/entregab3:v2 .
```

### 2. Iniciar el contenedor
Pasa el archivo `.env` configurado localmente y mapea los puertos correspondientes (por ejemplo, el puerto local `8080` apuntando al `8080` donde corre tu contenedor):
```bash
docker run --rm -p 8080:8080 --env-file .env backend:1.0.0
```
La aplicación será accesible desde tu computadora en: **`http://localhost:8080`**.

---

## 🔧 Solución a problemas comunes

### Error `querySrv ECONNREFUSED` al conectar con MongoDB Atlas
Si tu proveedor de internet tiene problemas para resolver direcciones de tipo `SRV` de MongoDB Atlas, el proyecto incluye un mecanismo de auto-recuperación que intercepta este error y reintenta la conexión utilizando los DNS públicos de Google (`8.8.8.8`). Si esto ocurre, verás el aviso en tu consola, pero la conexión se restablecerá con éxito de forma automática.
