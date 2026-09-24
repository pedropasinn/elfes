// Lógica única do endpoint /api/duvidas, usada pela função da Vercel
// (api/duvidas.js) e pelo servidor local (server.js).
// Arquivos em api/ que começam com "_" não viram funções na Vercel.
//
// Situação desde 09/2026: o envio de dúvidas foi encerrado (o professor
// faleceu em 21/09/2026). POST responde 410. A leitura (admin) só existe
// para exportar o que ainda estiver guardado e exige ADMIN_PASSWORD.

const crypto = require('crypto');
const fs = require('fs');

const MSG_ENCERRADO = 'O envio de dúvidas foi encerrado.';

function readDB(dbPath) {
  try {
    const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

// Comparação em tempo constante. O SHA-256 iguala o tamanho dos buffers,
// exigência do timingSafeEqual, sem vazar o tamanho da senha.
function senhaConfere(recebida, esperada) {
  const a = crypto.createHash('sha256').update(String(recebida)).digest();
  const b = crypto.createHash('sha256').update(String(esperada)).digest();
  return crypto.timingSafeEqual(a, b);
}

function senhaDoHeader(req) {
  const h = (req.headers && req.headers.authorization) || '';
  const m = /^Bearer\s+(.+)$/i.exec(h);
  return m ? m[1] : null;
}

function texto(v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string') return v;
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  try { return JSON.stringify(v); } catch { return ''; }
}

// Célula de CSV: aspas escapadas e neutralização de fórmulas
// (valores que começam com = + - @ tab ou CR ganham um apóstrofo).
function celulaCSV(v) {
  let s = texto(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}

function gerarCSV(data) {
  const colunas = ['data', 'nome', 'email', 'como_conheceu', 'satisfacao', 'aula', 'duvida', 'feedback'];
  const header = 'Data,Nome,Email,Como Conheceu,Satisfação,Aula,Dúvida,Feedback';
  const linhas = data.map(d => colunas.map(c => celulaCSV(d && d[c])).join(','));
  return '﻿' + [header, ...linhas].join('\r\n') + '\r\n';
}

function createHandler({ dbPath }) {
  return (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');

    if (req.method === 'POST') {
      return res.status(410).json({ erro: MSG_ENCERRADO });
    }

    if (req.method === 'GET' || req.method === 'HEAD') {
      const esperada = process.env.ADMIN_PASSWORD;
      if (!esperada) {
        return res.status(503).json({ erro: 'Leitura das dúvidas desativada: ADMIN_PASSWORD não configurada.' });
      }
      const recebida = senhaDoHeader(req);
      if (!recebida || !senhaConfere(recebida, esperada)) {
        res.setHeader('WWW-Authenticate', 'Bearer');
        return res.status(401).json({ erro: 'Senha de admin inválida.' });
      }

      const data = readDB(dbPath);
      const format = req.query && req.query.format;

      if (format === 'csv' || req.formatoCSV === true) {
        res.setHeader('Content-Type', 'text/csv; charset=utf-8');
        res.setHeader('Content-Disposition', 'attachment; filename="duvidas.csv"');
        return res.status(200).send(gerarCSV(data));
      }

      return res.status(200).json({ total: data.length, duvidas: data.slice().reverse() });
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ erro: 'Método não permitido.' });
  };
}

module.exports = { createHandler, gerarCSV, celulaCSV, senhaConfere, MSG_ENCERRADO };
