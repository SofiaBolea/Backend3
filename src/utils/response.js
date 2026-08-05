/**
 * Genera y envía una respuesta HTTP exitosa estandarizada.
 * @param {import('express').Response} res Objeto Response de Express
 * @param {number} [statusCode=200] Código de estado HTTP (por defecto 200)
 * @param {*} [payload] Datos principales devueltos por el endpoint
 * @param {string} [message] Mensaje descriptivo opcional
 */
export const successResponse = (res, { statusCode = 200, payload, message }) => {
  return res.status(statusCode).json({
    status: 'success',
    message,
    payload,
  })
};

/**
 * Genera y envía una respuesta HTTP de error estandarizada.
 * @param {import('express').Response} res Objeto Response de Express
 * @param {number} statusCode Código de estado HTTP (default 500)
 * @param {string} message Mensaje explicativo del error
 * @param {*} [details] Detalles de error opcionales
 */
export const errorResponse = (res, statusCode = 500, message = 'Error interno del servidor.', details = null) => {
  const responseBody = {
    status: 'error',
    message
  };

  if (details) {
    responseBody.details = details;
  }

  if (res.req && res.req.id) {
    responseBody.requestId = res.req.id;
  }

  return res.status(statusCode).json(responseBody);
};
