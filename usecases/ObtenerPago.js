// usecases/ObtenerPago.js
'use strict';

/**
 * Caso de uso: Obtener un pago por su ID.
 * Retorna null si no existe o si fue eliminado (soft delete).
 */
module.exports = async (repo, id) => {
  const pago = await repo.findById(id);
  if (!pago || pago.deletedAt !== null) return null;
  return pago;
};
