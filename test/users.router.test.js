import request from 'supertest';
import app from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/db.js';
import { generateTestToken } from './helpers/auth.helper.js';

describe('Pruebas para Users Router (/api/users)', () => {
  let adminToken;
  let userToken;

  beforeAll(async () => {
    await connectDB();
    adminToken = generateTestToken({ id: 'test-admin-id', role: 'admin', email: 'admin@test.com' });
    userToken = generateTestToken({ id: 'test-user-id', role: 'user', email: 'user@test.com' });
  });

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

  it('GET /api/users - Debe denegar el acceso sin token (401)', async () => {
    const res = await request(app)
      .get('/api/users')
      .expect(401);

    expect(res.body.status).toBe('error');
  });

  it('GET /api/users - Debe denegar el acceso a usuarios no administradores (403)', async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(403);

    expect(res.body.status).toBe('error');
  });

  it('GET /api/users - Debe obtener la lista completa de usuarios con token de admin', async () => {
    const res = await request(app)
      .get('/api/users')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(Array.isArray(res.body.payload)).toBe(true);
  });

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

  it('GET /api/users/:id - Debe obtener un usuario por su ID con token de admin', async () => {
    const res = await request(app)
      .get('/api/users/user-101')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.payload).toHaveProperty('first_name', 'Juan');
  });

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

  it('DELETE /api/users/:id - Debe eliminar un usuario con token de admin', async () => {
    const res = await request(app)
      .delete('/api/users/user-101')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.message).toMatch(/eliminado/i);
  });
});
