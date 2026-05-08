// routes/v1/pagos.routes.js
'use strict';

const router  = require('express').Router();
const Joi     = require('joi');

const auth            = require('../../middlewares/auth');
const validate        = require('../../middlewares/validate');
const InMemoryRepo    = require('../../infra/InMemoryPagoRepository');

const crearPago       = require('../../usecases/CrearPago');
const listarPagos     = require('../../usecases/ListarPagos');
const obtenerPago     = require('../../usecases/ObtenerPago');
const cambiarEstado   = require('../../usecases/CambiarEstadoPago');
const eliminarPago    = require('../../usecases/EliminarPago');

// Instancia unica del repositorio (singleton en memoria)
const repo = new InMemoryRepo();

// Esquemas Joi
const crearSchema = Joi.object({
  monto:          Joi.number().positive().required(),
  moneda:         Joi.string().uppercase().length(3).required(),
  idempotencyKey: Joi.string().optional(),
});

const estadoSchema = Joi.object({
  estado: Joi.string().valid('aprobado', 'rechazado').required(),
});

// Helper para respuesta 404
const notFound = (res, detail = 'Pago no encontrado') =>
  res.status(404).json({
    type:   'https://httpstatuses.com/404',
    title:  'Not Found',
    status: 404,
    detail,
  });

// Todas las rutas requieren autenticacion
router.use(auth);

// ─── GET /api/v1/pagos?page=1&limit=10 ───────────────────────────────────────
router.get('/', async (req, res, next) => {
  try {
    const page  = Math.max(1, parseInt(req.query.page)  || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));

    const todos     = await listarPagos(repo);
    const inicio    = (page - 1) * limit;
    const paginados = todos.slice(inicio, inicio + limit);

    res.json({
      data:  paginados.map(p => p.toJSON()),
      meta:  { page, limit, total: todos.length, pages: Math.ceil(todos.length / limit) },
    });
  } catch (e) { next(e); }
});

// ─── GET /api/v1/pagos/:id ────────────────────────────────────────────────────
router.get('/:id', async (req, res, next) => {
  try {
    const pago = await obtenerPago(repo, req.params.id);
    if (!pago) return notFound(res);
    res.json(pago.toJSON());
  } catch (e) { next(e); }
});

// ─── POST /api/v1/pagos ───────────────────────────────────────────────────────
router.post('/', validate(crearSchema), async (req, res, next) => {
  try {
    const { pago, created } = await crearPago(repo, req.body);
    res.status(created ? 201 : 200).json(pago.toJSON());
  } catch (e) { next(e); }
});

// ─── PATCH /api/v1/pagos/:id/estado ──────────────────────────────────────────
router.patch('/:id/estado', validate(estadoSchema), async (req, res, next) => {
  try {
    const pago = await cambiarEstado(repo, req.params.id, req.body.estado);
    if (!pago) return notFound(res);
    res.json(pago.toJSON());
  } catch (e) { next(e); }
});

// ─── DELETE /api/v1/pagos/:id ─────────────────────────────────────────────────
router.delete('/:id', async (req, res, next) => {
  try {
    const pago = await eliminarPago(repo, req.params.id);
    if (!pago) return notFound(res);
    res.json({ message: 'Pago eliminado correctamente (soft delete)', pago: pago.toJSON() });
  } catch (e) { next(e); }
});

module.exports = router;
