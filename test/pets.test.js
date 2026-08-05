import { jest } from '@jest/globals';
import petsService from '../src/services/pets.service.js';

describe('Pruebas Unitarias para PetsService', () => {
  let mockRepository;
  let serviceWithMock;

  beforeEach(() => {
    mockRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn()
    };
    serviceWithMock = new petsService.constructor(mockRepository);
  });

  it('getAllPets - Debe llamar al repositorio y retornar el listado de mascotas', async () => {
    const mockPets = [
      { id: 'pet-1', name: 'Firulais', specie: 'Perro' },
      { id: 'pet-2', name: 'Michi', specie: 'Gato' }
    ];
    mockRepository.findAll.mockResolvedValue(mockPets);

    const result = await serviceWithMock.getAllPets();

    expect(mockRepository.findAll).toHaveBeenCalledTimes(1);
    expect(result).toEqual(mockPets);
  });

  it('getPetById - Debe lanzar un error 400 si el ID proporcionado es inválido o vacío', async () => {
    await expect(serviceWithMock.getPetById('')).rejects.toThrow('El ID de la mascota proporcionado es inválido.');
    await expect(serviceWithMock.getPetById(null)).rejects.toThrow('El ID de la mascota proporcionado es inválido.');
  });

  it('getPetById - Debe lanzar un error 404 si la mascota no existe en la base de datos', async () => {
    mockRepository.findById.mockResolvedValue(null);

    await expect(serviceWithMock.getPetById('id-inexistente')).rejects.toThrow('No se encontró la mascota con el ID: id-inexistente');
  });

  it('createPet - Debe lanzar error 400 si faltan name o specie', async () => {
    await expect(serviceWithMock.createPet({ name: 'Firulais' })).rejects.toThrow('Los campos name y specie son obligatorios.');
  });

  it('createPet - Debe crear exitosamente una mascota cuando los datos son válidos', async () => {
    const petData = { name: 'Rocky', specie: 'Perro', breed: 'Bulldog', age: 2 };
    const createdPet = { id: 'pet-123', ...petData, adopted: false, owner: null };

    mockRepository.create.mockResolvedValue(createdPet);

    const result = await serviceWithMock.createPet(petData);

    expect(mockRepository.create).toHaveBeenCalledWith(petData);
    expect(result).toEqual(createdPet);
  });
});
