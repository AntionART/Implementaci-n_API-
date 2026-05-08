// domain/Pago.js
'use strict';

const { v4: uuidv4 } = require('uuid');

// Monedas permitidas segun ISO 4217
const ISO4217 = ['COP', 'USD', 'EUR', 'GBP', 'MXN', 'BRL'];

class DomainError extends Error {
  constructor(code, detail) {
    super(detail || code);
    this.name = 'DomainError';
    this.code = code;
  }
}

class Pago {
  #id;
  #monto;
  #moneda;
  #estado;
  #idempotencyKey;
  #createdAt;
  #deletedAt;

  constructor({ monto, moneda, idempotencyKey = null }) {
    if (!monto || typeof monto !== 'number' || monto <= 0) {
      throw new DomainError('MONTO_INVALIDO', 'El monto debe ser un numero positivo');
    }
    if (!moneda || !ISO4217.includes(moneda.toUpperCase())) {
      throw new DomainError(
        'MONEDA_INVALIDA',
        `Moneda '${moneda}' no permitida. Use: ${ISO4217.join(', ')}`
      );
    }

    this.#id             = uuidv4();
    this.#monto          = monto;
    this.#moneda         = moneda.toUpperCase();
    this.#estado         = 'pendiente';
    this.#idempotencyKey = idempotencyKey;
    this.#createdAt      = new Date();
    this.#deletedAt      = null;
  }

  aprobar() {
    if (this.#estado !== 'pendiente') {
      throw new DomainError(
        'TRANSICION_INVALIDA',
        `No se puede aprobar un pago en estado '${this.#estado}'`
      );
    }
    this.#estado = 'aprobado';
  }

  rechazar() {
    if (this.#estado !== 'pendiente') {
      throw new DomainError(
        'TRANSICION_INVALIDA',
        `No se puede rechazar un pago en estado '${this.#estado}'`
      );
    }
    this.#estado = 'rechazado';
  }

  softDelete() {
    this.#deletedAt = new Date();
  }

  toJSON() {
    return {
      id:             this.#id,
      monto:          this.#monto,
      moneda:         this.#moneda,
      estado:         this.#estado,
      idempotencyKey: this.#idempotencyKey,
      createdAt:      this.#createdAt,
      deletedAt:      this.#deletedAt,
    };
  }

  // Getters necesarios para el repositorio
  get id()             { return this.#id; }
  get idempotencyKey() { return this.#idempotencyKey; }
  get deletedAt()      { return this.#deletedAt; }
}

module.exports = { Pago, DomainError, ISO4217 };
