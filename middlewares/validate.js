// middlewares/validate.js
'use strict';

/**
 * Middleware de validacion de esquema con Joi.
 * Uso: router.post('/', validate(schema), handler)
 */
module.exports = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      type:   'https://httpstatuses.com/400',
      title:  'Bad Request',
      status: 400,
      detail: error.details.map(d => d.message).join('; '),
    });
  }
  req.body = value;
  next();
};
