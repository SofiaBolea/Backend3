import request from 'supertest';
import app from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/db.js';
import { generateTestToken } from './helpers/auth.helper.js';

// Suite de pruebas de integración para el enrutador de Usuarios (/api/users)
describe('Pruebas para Users Router (/api/users)', () => {
  let adminToken;
  let userToken;

  // Conecta con la base de datos y genera tokens válidos con rol "admin" y rol "user" antes de iniciar los tests
  beforeAll(async () => {
    await connectDB();
    adminToken = generateTestToken({ id: 'test-admin-id', role: 'admin', email: 'admin@test.com' });
    userToken = generateTestToken({ id: 'test-user-id', role: 'user', email: 'user@test.com' });
  });

  // Cierra la conexión de base de datos tras concluir todas las pruebas
  afterAll(async () => {
    await disconnectDB();
  });

  const newUserData = {
    first_name: 'Carlos',
    last_name: 'Gómez',
    email: `carlos.${Date.now()}@example.com`,
    age: 32,
    password: 'password123',
    role: 'user'
  };

  // Evalúa que la ruta GET bloquee el acceso con error 401 si no se envía el encabezado de autorización
  it('GET /api/users - Debe denegar el acceso sin token (401)', async () => {
    const res = await request(app)
      .get('/api/users')
      .expect(401);

    expect(res.body.status).toBe('error');
  });

  // Evalúa que la ruta GET bloquee con error 403 Forbidden a usuarios que estén autenticados pero no posean el rol de administrador
  it('GET /api/users - Debe denegar el acceso a usuarios no administradores (403)', async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(403);

    expect(res.body.status).toBe('error');
  });

  // Evalúa que un usuario autenticado con el rol de administrador pueda obtener exitosamente la lista de todos los usuarios (200 OK)
  it('GET /api/users - Debe obtener la lista completa de usuarios con token de admin', async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(Array.isArray(res.body.payload)).toBe(true);
  });

  // Evalúa que un administrador autenticado pueda dar de alta a un nuevo usuario exitosamente (201 Created) y no retorne la clave hasheada
  it('POST /api/users - Debe crear un nuevo usuario exitosamente con token de admin', async () => {
    const res = await request(app)
      .post('/api/users')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(newUserData)
      .expect(201);

    expect(res.body.status).toBe('success');
    expect(res.body.payload).toHaveProperty('email', newUserData.email);
    expect(res.body.payload).not.toHaveProperty('password');
  });

  // Evalúa que un administrador autenticado pueda consultar un usuario existente por su ID único (200 OK)
  it('GET /api/users/:id - Debe obtener un usuario por su ID con token de admin', async () => {
    const res = await request(app)
      .get('/api/users/user-101')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.payload).toHaveProperty('first_name', 'Juan');
  });

  // Evalúa que un administrador autenticado pueda actualizar exitosamente los campos de un usuario (200 OK)
  it('PUT /api/users/:id - Debe actualizar los datos de un usuario con token de admin', async () => {
    const updateData = { first_name: 'Juan Alberto' };
    const res = await request(app)
      .put('/api/users/user-101')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(updateData)
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.payload.first_name).toBe('Juan Alberto');
  });

  // Evalúa que un administrador autenticado pueda dar de baja (eliminar) un usuario por su ID de forma exitosa (200 OK)
  it('DELETE /api/users/:id - Debe eliminar un usuario con token de admin', async () => {
    const res = await request(app)
      .delete('/api/users/user-101')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.message).toMatch(/eliminado/i);
  });
});
