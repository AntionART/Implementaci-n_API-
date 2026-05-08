// usecases/CrearPago.js
'use strict';

const { Pago } = require('../domain/Pago');

/**
 * Caso de uso: Crear un nuevo pago.
 * Aplica idempotencia: si ya existe un pago con la misma key, lo retorna sin crear uno nuevo.
 */
module.exports = async (repo, { monto, moneda, idempotencyKey }) => {
  // Control de idempotencia
  if (idempotencyKey) {
    const existente = await repo.findByIdempotency(idempotencyKey);
    if (existente) {
      return { pago: existente, created: false };
    }
  }

  const pago = new Pago({ monto, moneda, idempotencyKey });
  await repo.save(pago);
  return { pago, created: true };
};
