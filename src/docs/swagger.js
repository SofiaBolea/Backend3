import swaggerJSDoc from 'swagger-jsdoc';
import config from '../config/config.js';

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Pet Adoptions API REST - Mascotas & Adopciones',
      version: '1.0.0',
      description: 'API REST para la gestión de mascotas en adopción, registro de adopciones, usuarios, mocks y autenticación.',
      contact: {
        name: 'Soporte Backend & Adopciones',
        email: 'adopciones@coder.com'
      }
    },
    servers: [
      {
        url: `http://localhost:${config.port}`,
        description: 'Servidor Local'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Ingresa tu token JWT obtenido al iniciar sesión en /api/auth/login'
        }
      },
      schemas: {
        Pet: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'pet-101' },
            name: { type: 'string', example: 'Firulais' },
            specie: { type: 'string', example: 'Perro' },
            breed: { type: 'string', example: 'Golden Retriever' },
            age: { type: 'integer', example: 3 },
            adopted: { type: 'boolean', example: false },
            owner: { type: 'string', example: null },
            image: { type: 'string', example: 'https://example.com/firulais.jpg' }
          }
        },
        Adoption: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'adopt-101' },
            owner: { type: 'string', example: 'user-101' },
            pet: { type: 'string', example: 'pet-101' },
            createdAt: { type: 'string', example: '2026-08-04T20:00:00.000Z' }
          }
        },
        User: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'user-101' },
            first_name: { type: 'string', example: 'Juan' },
            last_name: { type: 'string', example: 'Pérez' },
            email: { type: 'string', example: 'juan@coder.com' },
            age: { type: 'integer', example: 28 },
            role: { type: 'string', example: 'user' },
            pets: {
              type: 'array',
              items: { type: 'string' }
            }
          }
        },
        UserResponse: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'success' },
            payload: { $ref: '#/components/schemas/User' }
          }
        },
        AuthLoginResponse: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'success' },
            message: { type: 'string', example: 'Autenticación exitosa.' },
            token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
            payload: { $ref: '#/components/schemas/User' }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'error' },
            message: { type: 'string', example: 'Mensaje explicativo del error.' }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
