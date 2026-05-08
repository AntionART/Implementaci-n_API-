// usecases/EliminarPago.js
'use strict';

/**
 * Caso de uso: Soft delete de un pago.
 * No elimina fisicamente el registro; solo marca el campo deletedAt.
 */
module.exports = async (repo, id) => {
  return repo.softDelete(id);
};
