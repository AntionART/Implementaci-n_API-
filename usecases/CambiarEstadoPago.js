// usecases/CambiarEstadoPago.js
'use strict';

const { DomainError } = require('../domain/Pago');

/**
 * Caso de uso: Cambiar el estado de un pago (pendiente -> aprobado | rechazado).
 * Las transiciones invalidas son rechazadas por la entidad de dominio.
 */
module.exports = async (repo, id, nuevoEstado) => {
  const pago = await repo.findById(id);
  if (!pago || pago.deletedAt !== null) return null;

  if (nuevoEstado === 'aprobado') {
    pago.aprobar();
  } else if (nuevoEstado === 'rechazado') {
    pago.rechazar();
  } else {
    throw new DomainError(
      'ESTADO_INVALIDO',
      `Estado '${nuevoEstado}' no reconocido. Use: aprobado | rechazado`
    );
  }

  return pago;
};
