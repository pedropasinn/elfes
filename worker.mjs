import core from './api/_duvidas-core.js';
import regras from './public/_headers';

// O runtime aplica _headers somente aos assets. Reutiliza o bloco global na API.
const blocoGlobal = regras.trim().split(/\r?\n\s*\r?\n/)[0];
const seguranca = new Headers();
for (const linha of blocoGlobal.split(/\r?\n/).slice(1)) {
  const separador = linha.indexOf(':');
  seguranca.set(linha.slice(0, separador).trim(), linha.slice(separador + 1).trim());
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);

    let resposta;
    if (url.pathname === '/api/duvidas' || url.pathname === '/api/duvidas/') {
      resposta = await core.responderDuvidas({
        method: request.method,
        authorization: request.headers.get('Authorization'),
        formatoCSV: url.searchParams.get('format') === 'csv',
        senhaAdmin: env.ADMIN_PASSWORD,
        async lerDuvidas() {
          if (!env.DUVIDAS_ARQUIVO) return [];
          const arquivo = await env.DUVIDAS_ARQUIVO.get('duvidas.json');
          if (arquivo === null) throw new Error('Arquivo ausente no KV configurado');
          return JSON.parse(arquivo);
        }
      });
    } else {
      resposta = new Response(null, {
        status: 404,
        headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }
      });
    }
    for (const [nome, valor] of seguranca) resposta.headers.set(nome, valor);
    return resposta;
  }
};
