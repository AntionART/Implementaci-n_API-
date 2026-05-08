// middlewares/errorHandler.js
'use strict';

const { DomainError } = require('../domain/Pago');

/**
 * Error handler global — formato RFC 7807 Problem Details.
 * Debe registrarse DESPUES de todas las rutas en app.js.
 *
 * Respuesta estandar:
 * {
 *   type:   URI que identifica el tipo de error,
 *   title:  Descripcion corta del error,
 *   status: Codigo HTTP,
 *   detail: Mensaje legible para el desarrollador
 * }
 */
// eslint-disable-next-line no-unused-vars
module.exports = (err, req, res, next) => {
  // Error de dominio (reglas de negocio violadas)
  if (err instanceof DomainError) {
    return res.status(422).json({
      type:   `https://api.fintech.co/errors/${err.code}`,
      title:  err.code,
      status: 422,
      detail: err.message,
    });
  }

  // Error de validacion Joi
  if (err.isJoi || err.name === 'ValidationError') {
    return res.status(400).json({
      type:   'https://httpstatuses.com/400',
      title:  'Bad Request',
      status: 400,
      detail: err.message,
    });
  }

  // Error generico
  console.error('[ErrorHandler]', err);
  return res.status(500).json({
    type:   'https://httpstatuses.com/500',
    title:  'Internal Server Error',
    status: 500,
    detail: err.message || 'Error inesperado en el servidor',
  });
};
