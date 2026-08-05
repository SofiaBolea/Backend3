import request from 'supertest';
import app from '../src/app.js';
import { connectDB, disconnectDB } from '../src/config/db.js';
import { generateTestToken } from './helpers/auth.helper.js';

// Suite de pruebas de integración para el enrutador de Mascotas (/api/pets)
describe('Pruebas Integrales para Pets Router (/api/pets)', () => {
  let adminToken;
  let userToken;

  // Se ejecuta antes de todas las pruebas: abre la conexión de DB y genera tokens JWT de prueba con diferentes roles (admin y user)
  beforeAll(async () => {
    await connectDB();
    adminToken = generateTestToken({ id: 'test-admin-id', role: 'admin', email: 'admin@test.com' });
    userToken = generateTestToken({ id: 'test-user-id', role: 'user', email: 'user@test.com' });
  });

  // Se ejecuta después de todas las pruebas: cierra la conexión a la base de datos
  afterAll(async () => {
    await disconnectDB();
  });

  // Evalúa que cualquier usuario (incluso no autenticado) pueda listar el catálogo completo de mascotas (200 OK)
  it('GET /api/pets - Debe obtener el catálogo de mascotas sin requerir autenticación', async () => {
    const res = await request(app)
      .get('/api/pets')
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(Array.isArray(res.body.payload)).toBe(true);
  });

  // Evalúa la consulta de una mascota individual por su ID válido, retornando sus datos correspondientes
  it('GET /api/pets/:pid - Debe obtener una mascota existente por su ID', async () => {
    const res = await request(app)
      .get('/api/pets/pet-101')
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.payload).toHaveProperty('name', 'Firulais');
  });

  // Evalúa que un usuario autenticado pueda crear una mascota de forma exitosa (201 Created) y que por defecto tenga 'adopted: false'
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

  // Evalúa la protección de la ruta POST: debe denegar la creación si no se envía un token en los encabezados (401 Unauthorized)
  it('POST /api/pets - Debe rechazar la creación si falta el token (401)', async () => {
    const res = await request(app)
      .post('/api/pets')
      .send({ name: 'SinToken', specie: 'Gato' })
      .expect(401);

    expect(res.body.status).toBe('error');
  });

  // Evalúa que la ruta de actualización PUT rechace peticiones de usuarios sin rol de administrador (403 Forbidden)
  it('PUT /api/pets/:pid - Debe denegar la actualización a usuarios no admin (403)', async () => {
    const res = await request(app)
      .put('/api/pets/pet-101')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ name: 'NuevoNombre' })
      .expect(403);

    expect(res.body.status).toBe('error');
  });

  // Evalúa que la ruta PUT permita la actualización de datos de la mascota si el solicitante posee rol de administrador (200 OK)
  it('PUT /api/pets/:pid - Debe permitir actualización con token de administrador (200)', async () => {
    const res = await request(app)
      .put('/api/pets/pet-101')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ breed: 'Golden Retriever Mix' })
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.payload.breed).toBe('Golden Retriever Mix');
  });

  // Evalúa que la ruta DELETE elimine un registro de mascota únicamente cuando se le provee un token de administrador (200 OK)
  it('DELETE /api/pets/:pid - Debe permitir la eliminación con token de admin (200)', async () => {
    const res = await request(app)
      .delete('/api/pets/pet-103')
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    expect(res.body.status).toBe('success');
    expect(res.body.message).toMatch(/eliminada/i);
  });
});
