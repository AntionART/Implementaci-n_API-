// infra/InMemoryPagoRepository.js
'use strict';

const PagoRepository = require('../ports/PagoRepository');

class InMemoryPagoRepository extends PagoRepository {
  constructor() {
    super();
    this.store = new Map();
  }

  async save(pago) {
    this.store.set(pago.id, pago);
    return pago;
  }

  async findById(id) {
    return this.store.get(id) || null;
  }

  // Retorna solo pagos NO eliminados
  async findAll() {
    return [...this.store.values()].filter(p => p.deletedAt === null);
  }

  async softDelete(id) {
    const pago = await this.findById(id);
    if (!pago) return null;
    pago.softDelete();
    return pago;
  }

  async findByIdempotency(key) {
    for (const pago of this.store.values()) {
      if (pago.idempotencyKey === key) return pago;
    }
    return null;
  }
}

module.exports = InMemoryPagoRepository;
