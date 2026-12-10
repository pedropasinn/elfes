// Regras compartilhadas pelo Worker e pelo servidor Express local.
const crypto = require('node:crypto');

const MSG_ENCERRADO = 'O envio de dúvidas foi encerrado.';

// Comparação em tempo constante. O SHA-256 iguala o tamanho dos buffers,
// exigência do timingSafeEqual, sem vazar o tamanho da senha.
function senhaConfere(recebida, esperada) {
  const a = crypto.createHash('sha256').update(String(recebida)).digest();
  const b = crypto.createHash('sha256').update(String(esperada)).digest();
  return crypto.timingSafeEqual(a, b);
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

async function responderDuvidas({ method, authorization, formatoCSV, senhaAdmin, lerDuvidas }) {
  const headers = {
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, nofollow'
  };
  function json(status, dados) {
    headers['Content-Type'] = 'application/json; charset=utf-8';
    return new Response(method === 'HEAD' ? null : JSON.stringify(dados), { status, headers });
  }

  if (method === 'POST') return json(410, { erro: MSG_ENCERRADO });
  if (method !== 'GET' && method !== 'HEAD') {
    headers.Allow = 'GET, HEAD, POST';
    return json(405, { erro: 'Método não permitido.' });
  }
  if (!senhaAdmin) {
    return json(503, { erro: 'Leitura das dúvidas desativada: ADMIN_PASSWORD não configurada.' });
  }
  const bearer = /^Bearer\s+(.+)$/i.exec(authorization || '');
  if (!bearer || !senhaConfere(bearer[1], senhaAdmin)) {
    headers['WWW-Authenticate'] = 'Bearer';
    return json(401, { erro: 'Senha de admin inválida.' });
  }

  let dados;
  try {
    dados = await lerDuvidas();
    if (!Array.isArray(dados)) throw new TypeError();
  } catch {
    return json(503, { erro: 'Não foi possível ler o arquivo de dúvidas.' });
  }
  if (formatoCSV) {
    headers['Content-Type'] = 'text/csv; charset=utf-8';
    headers['Content-Disposition'] = 'attachment; filename="duvidas.csv"';
    return new Response(method === 'HEAD' ? null : gerarCSV(dados), { headers });
  }
  return json(200, { total: dados.length, duvidas: dados.slice().reverse() });
}

module.exports = { responderDuvidas, gerarCSV, celulaCSV, senhaConfere, MSG_ENCERRADO };
