// app.js
'use strict';

require('dotenv').config();

const express      = require('express');
const helmet       = require('helmet');
const morgan       = require('morgan');

const pagosRouter  = require('./routes/v1/pagos.routes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// ─── Middlewares globales ─────────────────────────────────────────────────────
app.use(helmet());                     // Cabeceras de seguridad HTTP
app.use(morgan('dev'));                 // Logging de requests
app.use(express.json());               // Parseo de body JSON

// ─── Rutas ────────────────────────────────────────────────────────────────────
app.use('/api/v1/pagos', pagosRouter);

// GET /api/v1/health - Liveness check para orquestadores (Docker, K8s)
app.get('/api/v1/health', (req, res) => {
  res.json({
    status:    'ok',
    uptime:    process.uptime(),
    timestamp: new Date().toISOString(),
    version:   process.env.API_VERSION || '1.0.0',
  });
});

// 404 para rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    type:   'https://httpstatuses.com/404',
    title:  'Not Found',
    status: 404,
    detail: `La ruta ${req.method} ${req.path} no existe`,
  });
});

// ─── Error handler global (siempre al final) ──────────────────────────────────
app.use(errorHandler);

module.exports = app;
