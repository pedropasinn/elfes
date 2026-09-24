// Servidor local de desenvolvimento. Serve public/ e reaproveita o mesmo
// handler de /api/duvidas usado na Vercel (api/_duvidas-core.js).
const express = require('express');
const path = require('path');
const { createHandler } = require('./api/_duvidas-core');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, 'db', 'duvidas.json');

const duvidas = createHandler({ dbPath: DB_PATH });

app.all('/api/duvidas', duvidas);
// Rota antiga do CSV local, mantida por compatibilidade.
app.get('/api/duvidas/csv', (req, res) => {
  req.formatoCSV = true;
  duvidas(req, res);
});

app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Admin: http://localhost:${PORT}/admin.html`);
});
