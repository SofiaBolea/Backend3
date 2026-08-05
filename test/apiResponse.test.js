import { successResponse, errorResponse } from '../src/utils/response.js';
import { expect, jest } from '@jest/globals';

// Helper para simular un objeto Response de Express mediante mocks de Jest
function createMockResponse() {
    return {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
    };
}

// Suite de pruebas unitarias para los métodos auxiliares de respuesta estandarizada de la API
describe("apiResponse helpers", () => {
    
    // Grupo de pruebas para evaluar la respuesta exitosa (successResponse)
    describe("successResponse", () => {
        // Evalúa que la respuesta exitosa configure el status HTTP 200 (default) e incluya el payload y mensaje correctos
        test("debería enviar una respuesta exitosa con status 200 por defecto, message y payload", () => {
            const res = createMockResponse();
            successResponse(res, {
                payload: [{ id: '1', title: "Mouse Gamer" }],
                message: "Product list"
            });
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({
                status: 'success',
                message: 'Product list',
                payload: [{ id: '1', title: "Mouse Gamer" }]
            });
        });

        // Evalúa que se pueda personalizar el código de estado HTTP (ej. 201 Created) en respuestas exitosas
        test("debería enviar una respuesta exitosa con statusCode personalizado (ej. 201)", () => {
            const res = createMockResponse();
            successResponse(res, {
                statusCode: 201,
                payload: { id: '2', title: "Teclado RGB" },
                message: "Producto creado exitosamente."
            });
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith({
                status: 'success',
                message: 'Producto creado exitosamente.',
                payload: { id: '2', title: "Teclado RGB" }
            });
        });
    });

    // Grupo de pruebas para evaluar el formateador de respuestas de error (errorResponse)
    describe("errorResponse", () => {
        // Evalúa que por defecto devuelva un error con código 500 y su mensaje estructurado correspondiente
        test("debería enviar una respuesta de error con status 500 por defecto", () => {
            const res = createMockResponse();
            errorResponse(res, 500, "Error interno del servidor.");
            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                status: 'error',
                message: 'Error interno del servidor.'
            });
        });

        // Evalúa que configure correctamente el código HTTP personalizado (ej. 400 Bad Request) y su mensaje descriptivo
        test("debería enviar una respuesta de error con statusCode 400 y mensaje personalizado", () => {
            const res = createMockResponse();
            errorResponse(res, 400, "Campos obligatorios faltantes.");
            expect(res.status).toHaveBeenCalledWith(400);
            expect(res.json).toHaveBeenCalledWith({
                status: 'error',
                message: 'Campos obligatorios faltantes.'
            });
        });
    });
});