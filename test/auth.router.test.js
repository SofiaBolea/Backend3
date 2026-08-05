import request from 'supertest';
import app from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/db.js';

// Suite de pruebas de integración para el enrutador de Autenticación (/api/auth)
describe('Pruebas para Auth Router (/api/auth)', () => {
  let token = '';
  const testUser = {
    first_name: 'Test',
    last_name: 'User',
    email: `test.${Date.now()}@example.com`,
    age: 25,
    password: 'password123'
  };

  // Se conecta a la base de datos de prueba
  beforeAll(async () => {
    await connectDB();
  });

  // Se desconecta de la base de datos de prueba al terminar
  afterAll(async () => {
    await disconnectDB();
  });

  // Evalúa que el registro de usuario sea exitoso (201), guarde los datos en la base y oculte la contraseña hasheada de la respuesta
  it('POST /api/auth/register - Debe registrar un nuevo usuario exitosamente', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testUser)
      .expect(201);

    expect(res.body.status).toBe('success');
    expect(res.body.payload).toHaveProperty('email', testUser.email);
    expect(res.body.payload).not.toHaveProperty('password');
    expect(res.body.payload).toHaveProperty('pets');
  });

  // Evalúa que no se permita registrar un usuario con un email duplicado (retorna 400 Bad Request)
  it('POST /api/auth/register - Debe fallar si el email ya existe', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testUser)
      .expect(400);

    expect(res.body.status).toBe('error');
    expect(res.body.message).toMatch(/registrado/i);
  });

  // Evalúa que al ingresar credenciales correctas se genere un token JWT válido y se retorne la información básica del usuario
  it('POST /api/auth/login - Debe autenticar al usuario y retornar un JWT token', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: testUser.email,
        password: testUser.password
      })
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body).toHaveProperty('token');
    token = res.body.token; // Guardamos el token generado para usarlo en las pruebas de rutas autenticadas
    expect(res.body.payload.email).toBe(testUser.email);
  });

  // Evalúa el rechazo de peticiones de login con contraseña incorrecta (retorna 401 Unauthorized)
  it('POST /api/auth/login - Debe rechazar credenciales incorrectas', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: testUser.email,
        password: 'wrongpassword'
      })
      .expect(401);

    expect(res.body.status).toBe('error');
    expect(res.body.message).toMatch(/inválidas/i);
  });

  // Evalúa que la ruta protegida /api/auth/current bloquee peticiones que no provean token de autenticación (retorna 401)
  it('GET /api/auth/current - Debe denegar acceso sin token en el header', async () => {
    const res = await request(app)
      .get('/api/auth/current')
      .expect(401);

    expect(res.body.status).toBe('error');
  });

  // Evalúa que la ruta /api/auth/current permita el acceso al enviar un token JWT válido en el header "Authorization" y retorne la info del usuario
  it('GET /api/auth/current - Debe permitir acceso y retornar los datos del usuario autenticado con token válido', async () => {
    const res = await request(app)
      .get('/api/auth/current')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.payload).toHaveProperty('email', testUser.email);
  });
});
