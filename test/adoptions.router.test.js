import request from 'supertest';
import app from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/db.js';

// Suite de pruebas de integración para el enrutador de Adopciones (/api/adoptions) y Mocking (/api/mocks)
describe('Pruebas Integrales para Adoptions Router (/api/adoptions) y Mocks (/api/mocks)', () => {
  
  // Establece la conexión a la base de datos de prueba antes de correr la suite
  beforeAll(async () => {
    await connectDB();
  });

  // Cierra la conexión a la base de datos de prueba tras finalizar todos los tests
  afterAll(async () => {
    await disconnectDB();
  });

  // Evalúa que la ruta GET de listado de adopciones funcione correctamente y devuelva un arreglo en el payload
  it('GET /api/adoptions - Debe obtener el listado de adopciones', async () => {
    const res = await request(app)
      .get('/api/adoptions')
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(Array.isArray(res.body.payload)).toBe(true);
  });

  // Evalúa que la ruta POST cree un registro de adopción asociando correctamente un usuario y una mascota
  it('POST /api/adoptions/:uid/:pid - Debe procesar la adopción de una mascota por un usuario', async () => {
    const res = await request(app)
      .post('/api/adoptions/user-101/pet-102')
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.message).toMatch(/adoptada exitosamente/i);
    expect(res.body.payload).toHaveProperty('owner', 'user-101');
    expect(res.body.payload).toHaveProperty('pet', 'pet-102');
  });

  // Evalúa la regla de negocio: no se puede adoptar una mascota que ya tiene estado 'adopted: true' (retorna 400 Bad Request)
  it('POST /api/adoptions/:uid/:pid - Debe denegar adoptar una mascota ya adoptada (400)', async () => {
    const res = await request(app)
      .post('/api/adoptions/user-101/pet-102')
      .expect(400);

    expect(res.body.status).toBe('error');
    expect(res.body.message).toMatch(/ya ha sido adoptada/i);
  });

  // Evalúa que el generador de datos simulados en memoria devuelva la cantidad exacta de mascotas solicitadas mediante query
  it('GET /api/mocks/mockingpets - Debe devolver un listado de mascotas mock generadas', async () => {
    const res = await request(app)
      .get('/api/mocks/mockingpets?amount=10')
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.payload.length).toBe(10);
    expect(res.body.payload[0]).toHaveProperty('name');
    expect(res.body.payload[0]).toHaveProperty('specie');
  });

  // Evalúa que el generador de usuarios simulados genere el listado con contraseña hasheada y rol por defecto
  it('GET /api/mocks/mockingusers - Debe devolver un listado de usuarios mock generados', async () => {
    const res = await request(app)
      .get('/api/mocks/mockingusers?amount=5')
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.payload.length).toBe(5);
    expect(res.body.payload[0]).toHaveProperty('password');
    expect(res.body.payload[0]).toHaveProperty('role');
  });

  // Evalúa el guardado masivo en base de datos: genera usuarios y mascotas e inserta ambos arreglos en sus respectivas colecciones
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
