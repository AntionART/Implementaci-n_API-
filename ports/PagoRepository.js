// ports/PagoRepository.js
'use strict';

/**
 * Puerto (interfaz) del repositorio de Pagos.
 * Define el contrato que debe cumplir cualquier implementacion concreta
 * (en memoria, PostgreSQL, MongoDB, etc.).
 */
class PagoRepository {
  async save(pago)         { throw new Error('NotImplemented: save'); }
  async findById(id)       { throw new Error('NotImplemented: findById'); }
  async findAll()          { throw new Error('NotImplemented: findAll'); }
  async softDelete(id)     { throw new Error('NotImplemented: softDelete'); }
  async findByIdempotency(key) { throw new Error('NotImplemented: findByIdempotency'); }
}

module.exports = PagoRepository;
