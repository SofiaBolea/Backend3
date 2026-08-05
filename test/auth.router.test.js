import request from 'supertest';
import app from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/db.js';

describe('Pruebas para Auth Router (/api/auth)', () => {
  let token = '';
  const testUser = {
    first_name: 'Test',
    last_name: 'User',
    email: `test.${Date.now()}@example.com`,
    age: 25,
    password: 'password123'
  };

  beforeAll(async () => {
    await connectDB();
  });

  afterAll(async () => {
    await disconnectDB();
  });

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

  it('POST /api/auth/register - Debe fallar si el email ya existe', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testUser)
      .expect(400);

    expect(res.body.status).toBe('error');
    expect(res.body.message).toMatch(/registrado/i);
  });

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
    token = res.body.token;
    expect(res.body.payload.email).toBe(testUser.email);
  });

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

  it('GET /api/auth/current - Debe denegar acceso sin token en el header', async () => {
    const res = await request(app)
      .get('/api/auth/current')
      .expect(401);

    expect(res.body.status).toBe('error');
  });

  it('GET /api/auth/current - Debe permitir acceso y retornar los datos del usuario autenticado con token válido', async () => {
    const res = await request(app)
      .get('/api/auth/current')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.payload).toHaveProperty('email', testUser.email);
  });
});
