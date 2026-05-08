// middlewares/auth.js
'use strict';

/**
 * Middleware de autenticacion por Bearer token.
 * Verifica el header Authorization contra el token configurado en .env.
 * Retorna 401 con formato RFC 7807 si el token es invalido o esta ausente.
 */
module.exports = (req, res, next) => {
  const authHeader = req.headers['authorization'] || '';

  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      type:   'https://httpstatuses.com/401',
      title:  'Unauthorized',
      status: 401,
      detail: 'Encabezado Authorization ausente o mal formado. Use: Bearer <token>',
    });
  }

  const token = authHeader.slice(7).trim();

  if (token !== process.env.API_TOKEN) {
    return res.status(401).json({
      type:   'https://httpstatuses.com/401',
      title:  'Unauthorized',
      status: 401,
      detail: 'Token invalido',
    });
  }

  next();
};
