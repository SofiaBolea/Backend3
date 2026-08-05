// Grupo de pruebas básicas de diagnóstico ("smoke tests") para verificar el entorno de testing
describe('Testing setup', () => {
    // Evalúa que la configuración básica de Jest funcione y resuelva aserciones aritméticas simples
    test("Jest funciona correctamente", () => {
        // Declaramos lo que esperamos que pase
        expect(1 + 1).toBe(2)
    })
});
