import { createHash } from '../utils/hash.js';
import petsRepository from '../repositories/pets.repository.js';
import usersRepository from '../repositories/users.repository.js';

class MocksService {
  constructor(pRepo = petsRepository, uRepo = usersRepository) {
    this.petsRepository = pRepo;
    this.usersRepository = uRepo;
  }

  generateMockPets(amount = 5) {
    const species = ['Perro', 'Gato', 'Conejo', 'Hámster'];
    const breeds = {
      Perro: ['Labrador', 'Golden Retriever', 'Bulldog', 'Caniche', 'Mestizo', 'Beagle'],
      Gato: ['Siames', 'Persa', 'Angora', 'Bengalí', 'Mestizo'],
      Conejo: ['Enano Holandés', 'Cabeza de León', 'Belier'],
      Hámster: ['Sirio', 'Ruso']
    };
    const dogImages = [
      'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80'
    ];
    const catImages = [
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=600&q=80'
    ];

    const petNames = ['Bobby', 'Luna', 'Max', 'Bella', 'Charlie', 'Milo', 'Coco', 'Thor', 'Simba', 'Lola', 'Nala', 'Toby'];

    const mockPets = [];
    for (let i = 0; i < amount; i++) {
      const name = petNames[i % petNames.length] + (i >= petNames.length ? ` ${i}` : '');
      const specie = species[Math.floor(Math.random() * species.length)];
      const specieBreeds = breeds[specie] || ['Mestizo'];
      const breed = specieBreeds[Math.floor(Math.random() * specieBreeds.length)];
      const age = Math.floor(Math.random() * 10) + 1;
      const image = specie === 'Perro' 
        ? dogImages[i % dogImages.length] 
        : (specie === 'Gato' ? catImages[i % catImages.length] : 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=600&q=80');

      mockPets.push({
        name,
        specie,
        breed,
        age,
        adopted: false,
        owner: null,
        image
      });
    }

    return mockPets;
  }

  generateMockUsers(amount = 5) {
    const firstNames = ['Carlos', 'Ana', 'María', 'Lucas', 'Sofia', 'Mateo', 'Valentina', 'Diego', 'Camila', 'Joaquín'];
    const lastNames = ['Gómez', 'Rodríguez', 'López', 'Martínez', 'González', 'Pérez', 'Sánchez', 'Fernández'];

    const mockUsers = [];
    const timestamp = Date.now();
    for (let i = 0; i < amount; i++) {
      const fn = firstNames[i % firstNames.length];
      const ln = lastNames[i % lastNames.length];
      const randomId = Math.floor(Math.random() * 100000);
      const email = `${fn.toLowerCase().replace(/[^a-z]/g, '')}.${ln.toLowerCase().replace(/[^a-z]/g, '')}.${timestamp}.${i}_${randomId}@example.com`;

      mockUsers.push({
        first_name: fn,
        last_name: ln,
        email,
        age: Math.floor(Math.random() * 40) + 18,
        password: createHash('coder123'),
        role: i === 0 ? 'admin' : 'user',
        pets: []
      });
    }

    return mockUsers;
  }

  async generateData(usersAmount = 5, petsAmount = 5) {
    const mockUsers = this.generateMockUsers(usersAmount);
    const mockPets = this.generateMockPets(petsAmount);

    const createdUsers = [];
    for (const u of mockUsers) {
      const created = await this.usersRepository.create(u);
      createdUsers.push(created);
    }

    const createdPets = [];
    for (const p of mockPets) {
      const created = await this.petsRepository.create(p);
      createdPets.push(created);
    }

    return {
      users: createdUsers,
      pets: createdPets
    };
  }
}

export default new MocksService();
