// usecases/ListarPagos.js
'use strict';

/**
 * Caso de uso: Listar todos los pagos activos (no eliminados).
 * La paginacion se maneja en la capa de presentacion (routes).
 */
module.exports = async (repo) => {
  return repo.findAll();
};
