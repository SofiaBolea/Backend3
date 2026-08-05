import { successResponse, errorResponse } from '../src/utils/response.js';
import { expect, jest } from '@jest/globals';

function createMockResponse() {
    return {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
    };
}

describe("apiResponse helpers", () => {
    describe("successResponse", () => {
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

    describe("errorResponse", () => {
        test("debería enviar una respuesta de error con status 500 por defecto", () => {
            const res = createMockResponse();
            errorResponse(res, 500, "Error interno del servidor.");
            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                status: 'error',
                message: 'Error interno del servidor.'
            });
        });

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