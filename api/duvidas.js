const path = require('path');
const { createHandler } = require('./_duvidas-core');

// Na Vercel só /tmp é gravável, e é efêmero: o que estava lá já se perdeu.
module.exports = createHandler({ dbPath: path.join('/tmp', 'duvidas.json') });
