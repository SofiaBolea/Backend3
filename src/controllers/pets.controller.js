import petsService from '../services/pets.service.js';

class PetsController {
  async getAllPets(req, res, next) {
    try {
      const pets = await petsService.getAllPets();
      res.status(200).json({ status: 'success', payload: pets });
    } catch (error) {
      next(error);
    }
  }

  async getPetById(req, res, next) {
    try {
      const { pid } = req.params;
      const pet = await petsService.getPetById(pid);
      res.status(200).json({ status: 'success', payload: pet });
    } catch (error) {
      next(error);
    }
  }

  async createPet(req, res, next) {
    try {
      const pet = await petsService.createPet(req.body);
      res.status(201).json({ status: 'success', payload: pet });
    } catch (error) {
      next(error);
    }
  }

  async updatePet(req, res, next) {
    try {
      const { pid } = req.params;
      const updatedPet = await petsService.updatePet(pid, req.body);
      res.status(200).json({ status: 'success', payload: updatedPet });
    } catch (error) {
      next(error);
    }
  }

  async deletePet(req, res, next) {
    try {
      const { pid } = req.params;
      await petsService.deletePet(pid);
      res.status(200).json({ status: 'success', message: `Mascota con ID ${pid} eliminada exitosamente.` });
    } catch (error) {
      next(error);
    }
  }
}

export default new PetsController();
