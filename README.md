# Fintech API — Lab 7

**Tecnologias Emergentes | Ingenieria de Software | 8.° Semestre**
Autor: Daniel David Arteaga Perez | 7 mayo 2026

API production-ready con Node.js + Express, arquitectura Clean Architecture ligera,
autenticacion por Bearer token, manejo de errores RFC 7807 e idempotencia en pagos.

---

## Instalacion

```bash
npm install
```

Configura el archivo `.env` (ya incluido con valores de lab):

```
PORT=3000
API_TOKEN=mi-token-secreto-fintech-2026
API_VERSION=1.0.0
```

## Ejecucion

```bash
# Produccion
npm start

# Desarrollo (con nodemon)
npm run dev
```

## Endpoints

| Metodo | Endpoint                    | Auth   | Descripcion                        |
|--------|-----------------------------|--------|------------------------------------|
| GET    | /api/v1/health              | No     | Liveness check                     |
| GET    | /api/v1/pagos               | Bearer | Listar pagos (paginado)            |
| GET    | /api/v1/pagos/:id           | Bearer | Detalle de un pago                 |
| POST   | /api/v1/pagos               | Bearer | Crear pago (con idempotencia)      |
| PATCH  | /api/v1/pagos/:id/estado    | Bearer | Cambiar estado: aprobado/rechazado |
| DELETE | /api/v1/pagos/:id           | Bearer | Soft delete                        |

## Autenticacion

Todas las rutas (excepto /health) requieren el encabezado:

```
Authorization: Bearer mi-token-secreto-fintech-2026
```

## Ejemplo — Crear pago

```bash
curl -X POST http://localhost:3000/api/v1/pagos \
  -H "Authorization: Bearer mi-token-secreto-fintech-2026" \
  -H "Content-Type: application/json" \
  -d '{"monto": 150000, "moneda": "COP", "idempotencyKey": "key-001"}'
```

## Coleccion Postman

Importar el archivo `postman_collection.json` en Postman.
Configurar la variable `pagoId` con el UUID retornado al crear un pago.

## Arquitectura

```
domain/          — Entidad Pago + DomainError (reglas de negocio puras)
ports/           — Interfaz abstracta PagoRepository
infra/           — InMemoryPagoRepository (implementacion concreta)
usecases/        — Casos de uso (CrearPago, ListarPagos, etc.)
routes/v1/       — Routing HTTP + validacion Joi
middlewares/     — auth, validate, errorHandler
```

Para migrar a PostgreSQL: crear `PostgresPagoRepository.js` en `infra/`
que extienda `PagoRepository`. El resto de la aplicacion no cambia.
