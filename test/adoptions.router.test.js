import request from 'supertest';
import app from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/db.js';

describe('Pruebas Integrales para Adoptions Router (/api/adoptions) y Mocks (/api/mocks)', () => {
  beforeAll(async () => {
    await connectDB();
  });

  afterAll(async () => {
    await disconnectDB();
  });

  it('GET /api/adoptions - Debe obtener el listado de adopciones', async () => {
    const res = await request(app)
      .get('/api/adoptions')
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(Array.isArray(res.body.payload)).toBe(true);
  });

  it('POST /api/adoptions/:uid/:pid - Debe procesar la adopción de una mascota por un usuario', async () => {
    const res = await request(app)
      .post('/api/adoptions/user-101/pet-102')
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.message).toMatch(/adoptada exitosamente/i);
    expect(res.body.payload).toHaveProperty('owner', 'user-101');
    expect(res.body.payload).toHaveProperty('pet', 'pet-102');
  });

  it('POST /api/adoptions/:uid/:pid - Debe denegar adoptar una mascota ya adoptada (400)', async () => {
    const res = await request(app)
      .post('/api/adoptions/user-101/pet-102')
      .expect(400);

    expect(res.body.status).toBe('error');
    expect(res.body.message).toMatch(/ya ha sido adoptada/i);
  });

  it('GET /api/mocks/mockingpets - Debe devolver un listado de mascotas mock generadas', async () => {
    const res = await request(app)
      .get('/api/mocks/mockingpets?amount=10')
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.payload.length).toBe(10);
    expect(res.body.payload[0]).toHaveProperty('name');
    expect(res.body.payload[0]).toHaveProperty('specie');
  });

  it('GET /api/mocks/mockingusers - Debe devolver un listado de usuarios mock generados', async () => {
    const res = await request(app)
      .get('/api/mocks/mockingusers?amount=5')
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.payload.length).toBe(5);
    expect(res.body.payload[0]).toHaveProperty('password');
    expect(res.body.payload[0]).toHaveProperty('role');
  });

  it('POST /api/mocks/generateData - Debe generar e insertar usuarios y mascotas', async () => {
    const res = await request(app)
      .post('/api/mocks/generateData')
      .send({ users: 3, pets: 3 })
      .expect(201);

    expect(res.body.status).toBe('success');
    expect(res.body.payload.users.length).toBe(3);
    expect(res.body.payload.pets.length).toBe(3);
  });
});
