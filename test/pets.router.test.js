import request from 'supertest';
import app from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/db.js';
import { generateTestToken } from './helpers/auth.helper.js';

describe('Pruebas Integrales para Pets Router (/api/pets)', () => {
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

  it('GET /api/pets - Debe obtener el catálogo de mascotas sin requerir autenticación', async () => {
    const res = await request(app)
      .get('/api/pets')
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(Array.isArray(res.body.payload)).toBe(true);
  });

  it('GET /api/pets/:pid - Debe obtener una mascota existente por su ID', async () => {
    const res = await request(app)
      .get('/api/pets/pet-101')
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.payload).toHaveProperty('name', 'Firulais');
  });

  it('POST /api/pets - Debe crear una mascota exitosamente con token válido', async () => {
    const newPet = {
      name: 'Toby',
      specie: 'Perro',
      breed: 'Beagle',
      age: 2
    };

    const res = await request(app)
      .post('/api/pets')
      .set('Authorization', `Bearer ${userToken}`)
      .send(newPet)
      .expect(201);

    expect(res.body.status).toBe('success');
    expect(res.body.payload).toHaveProperty('name', 'Toby');
    expect(res.body.payload).toHaveProperty('adopted', false);
  });

  it('POST /api/pets - Debe rechazar la creación si falta el token (401)', async () => {
    const res = await request(app)
      .post('/api/pets')
      .send({ name: 'SinToken', specie: 'Gato' })
      .expect(401);

    expect(res.body.status).toBe('error');
  });

  it('PUT /api/pets/:pid - Debe denegar la actualización a usuarios no admin (403)', async () => {
    const res = await request(app)
      .put('/api/pets/pet-101')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ name: 'NuevoNombre' })
      .expect(403);

    expect(res.body.status).toBe('error');
  });

  it('PUT /api/pets/:pid - Debe permitir actualización con token de administrador (200)', async () => {
    const res = await request(app)
      .put('/api/pets/pet-101')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ breed: 'Golden Retriever Mix' })
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.payload.breed).toBe('Golden Retriever Mix');
  });

  it('DELETE /api/pets/:pid - Debe permitir la eliminación con token de admin (200)', async () => {
    const res = await request(app)
      .delete('/api/pets/pet-103')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.message).toMatch(/eliminada/i);
  });
});
