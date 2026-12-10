const express = require('express');
const path = require('path');
const { readFile } = require('node:fs/promises');
const { responderDuvidas } = require('./api/_duvidas-core');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, 'db', 'duvidas.json');

async function lerDuvidas() {
  try {
    return JSON.parse(await readFile(DB_PATH, 'utf8'));
  } catch (erro) {
    if (erro.code === 'ENOENT') return [];
    throw erro;
  }
}

async function duvidas(req, res, next) {
  try {
    const resposta = await responderDuvidas({
      method: req.method,
      authorization: req.get('Authorization'),
      formatoCSV: req.route.path === '/api/duvidas/csv' || req.query.format === 'csv',
      senhaAdmin: process.env.ADMIN_PASSWORD,
      lerDuvidas
    });
    res.status(resposta.status).set(Object.fromEntries(resposta.headers));
    res.end(Buffer.from(await resposta.arrayBuffer()));
  } catch (erro) {
    next(erro);
  }
}

app.all('/api/duvidas', duvidas);
app.get('/api/duvidas/csv', duvidas);

app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Admin: http://localhost:${PORT}/admin.html`);
});
