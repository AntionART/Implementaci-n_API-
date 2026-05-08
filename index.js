// index.js
'use strict';

const app  = require('./app');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n  Fintech API corriendo en http://localhost:${PORT}`);
  console.log(`  Health: http://localhost:${PORT}/api/v1/health`);
  console.log(`  Pagos:  http://localhost:${PORT}/api/v1/pagos`);
  console.log(`  Token:  ${process.env.API_TOKEN}\n`);
});
