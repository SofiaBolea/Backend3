import petsRepository from '../repositories/pets.repository.js';

class PetsService {
  constructor(repository = petsRepository) {
    this.repository = repository;
  }

  async getAllPets() {
    return await this.repository.findAll();
  }

  async getPetById(id) {
    if (!id || typeof id !== 'string') {
      const error = new Error('El ID de la mascota proporcionado es inválido.');
      error.statusCode = 400;
      throw error;
    }

    const pet = await this.repository.findById(id);
    if (!pet) {
      const error = new Error(`No se encontró la mascota con el ID: ${id}`);
      error.statusCode = 404;
      throw error;
    }

    return pet;
  }

  async createPet(data) {
    const { name, specie } = data || {};

    if (!name || !specie) {
      const error = new Error('Los campos name y specie son obligatorios.');
      error.statusCode = 400;
      throw error;
    }

    const newPet = await this.repository.create(data);
    return newPet;
  }

  async updatePet(id, updateData) {
    await this.getPetById(id);
    return await this.repository.update(id, updateData);
  }

  async deletePet(id) {
    await this.getPetById(id);
    return await this.repository.delete(id);
  }
}

export default new PetsService();
