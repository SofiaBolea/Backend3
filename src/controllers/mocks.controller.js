import mocksService from '../services/mocks.service.js';

class MocksController {
  getMockingPets(req, res, next) {
    try {
      const amount = req.query.amount ? parseInt(req.query.amount, 10) : 50;
      const pets = mocksService.generateMockPets(amount);
      res.status(200).json({ status: 'success', payload: pets });
    } catch (error) {
      next(error);
    }
  }

  getMockingUsers(req, res, next) {
    try {
      const amount = req.query.amount ? parseInt(req.query.amount, 10) : 50;
      const users = mocksService.generateMockUsers(amount);
      res.status(200).json({ status: 'success', payload: users });
    } catch (error) {
      next(error);
    }
  }

  async generateData(req, res, next) {
    try {
      const { users = 10, pets = 10 } = req.body || {};
      const result = await mocksService.generateData(Number(users), Number(pets));
      res.status(201).json({
        status: 'success',
        message: `Se generaron e insertaron ${result.users.length} usuarios y ${result.pets.length} mascotas exitosamente.`,
        payload: result
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new MocksController();
