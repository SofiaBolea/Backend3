
import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

import mongoose from 'mongoose';
import { env } from '../config/env.js';
import PetModel from '../models/pets.model.js';
import UserModel from '../models/users.model.js';
import AdoptionModel from '../models/adoptions.model.js';
import { createHash } from '../utils/hash.js';

const seedData = async () => {
  try {
    console.log('[Seeder] Conectando a MongoDB en:', env.mongoUri);
    await mongoose.connect(env.mongoUri);
    console.log('[Seeder] Conectado exitosamente.');

    // 1. Limpiar colecciones previas
    console.log('[Seeder] Limpiando colecciones anteriores...');
    await PetModel.deleteMany({});
    await UserModel.deleteMany({});
    await AdoptionModel.deleteMany({});
    console.log('[Seeder] Colecciones limpias.');

    // 2. Crear Usuarios semilla
    console.log('[Seeder] Creando usuarios...');
    const users = await UserModel.insertMany([
      {
        first_name: 'Admin',
        last_name: 'Refugio',
        email: 'admin@coder.com',
        age: 35,
        password: createHash('admin123'),
        role: 'admin',
        pets: []
      },
      {
        first_name: 'Juan',
        last_name: 'Pérez',
        email: 'juan@coder.com',
        age: 28,
        password: createHash('user123'),
        role: 'user',
        pets: []
      },
      {
        first_name: 'Maria',
        last_name: 'Gomez',
        email: 'maria@coder.com',
        age: 25,
        password: createHash('user123'),
        role: 'user',
        pets: []
      }
    ]);
    console.log(`[Seeder] ${users.length} usuarios creados.`);

    // 3. Crear Mascotas semilla
    console.log('[Seeder] Creando mascotas...');
    const pets = await PetModel.insertMany([
      {
        name: 'Firulais',
        specie: 'Perro',
        breed: 'Golden Retriever',
        age: 3,
        adopted: false,
        owner: null,
        image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Michi',
        specie: 'Gato',
        breed: 'Siames',
        age: 2,
        adopted: false,
        owner: null,
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Rocky',
        specie: 'Perro',
        breed: 'Bulldog Francés',
        age: 1,
        adopted: false,
        owner: null,
        image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'Tambor',
        specie: 'Conejo',
        breed: 'Cabeza de León',
        age: 1,
        adopted: false,
        owner: null,
        image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=600&q=80'
      }
    ]);
    console.log(`[Seeder] ${pets.length} mascotas creadas.`);

    console.log('[Seeder] Seeding de adopción de mascotas finalizado con éxito! 🌱🐾');
  } catch (error) {
    console.error('[Seeder] Error crítico durante el seed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('[Seeder] Desconectado de MongoDB.');
  }
};

seedData();
