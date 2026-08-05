import adoptionsService from '../services/adoptions.service.js';

class AdoptionsController {
  async getAllAdoptions(req, res, next) {
    try {
      const adoptions = await adoptionsService.getAllAdoptions();
      res.status(200).json({ status: 'success', payload: adoptions });
    } catch (error) {
      next(error);
    }
  }

  async getAdoptionById(req, res, next) {
    try {
      const { aid } = req.params;
      const adoption = await adoptionsService.getAdoptionById(aid);
      res.status(200).json({ status: 'success', payload: adoption });
    } catch (error) {
      next(error);
    }
  }

  async adoptPet(req, res, next) {
    try {
      const { uid, pid } = req.params;
      const adoption = await adoptionsService.adoptPet(uid, pid);
      res.status(200).json({ status: 'success', message: 'Mascota adoptada exitosamente', payload: adoption });
    } catch (error) {
      next(error);
    }
  }
}

export default new AdoptionsController();
