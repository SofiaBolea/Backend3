import adoptionsRepository from '../repositories/adoptions.repository.js';
import petsRepository from '../repositories/pets.repository.js';
import usersRepository from '../repositories/users.repository.js';

class AdoptionsService {
  constructor(
    repository = adoptionsRepository,
    pRepository = petsRepository,
    uRepository = usersRepository
  ) {
    this.repository = repository;
    this.petsRepository = pRepository;
    this.usersRepository = uRepository;
  }

  async getAllAdoptions() {
    return await this.repository.findAll();
  }

  async getAdoptionById(id) {
    if (!id || typeof id !== 'string') {
      const error = new Error('El ID de adopción proporcionado es inválido.');
      error.statusCode = 400;
      throw error;
    }

    const adoption = await this.repository.findById(id);
    if (!adoption) {
      const error = new Error(`No se encontró la adopción con el ID: ${id}`);
      error.statusCode = 404;
      throw error;
    }

    return adoption;
  }

  async adoptPet(uid, pid) {
    const user = await this.usersRepository.findById(uid);
    if (!user) {
      const error = new Error(`Usuario no encontrado con el ID: ${uid}`);
      error.statusCode = 404;
      throw error;
    }

    const pet = await this.petsRepository.findById(pid);
    if (!pet) {
      const error = new Error(`Mascota no encontrada con el ID: ${pid}`);
      error.statusCode = 404;
      throw error;
    }

    if (pet.adopted) {
      const error = new Error('La mascota ya ha sido adoptada previamente.');
      error.statusCode = 400;
      throw error;
    }

    // Actualizar estado de la mascota
    await this.petsRepository.update(pid, { adopted: true, owner: uid });

    // Actualizar lista de mascotas del usuario
    const userPets = user.pets ? [...user.pets] : [];
    userPets.push(pid);
    await this.usersRepository.update(uid, { pets: userPets });

    // Registrar adopción
    const adoption = await this.repository.create(uid, pid);
    return adoption;
  }
}

export default new AdoptionsService();
