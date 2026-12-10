# Migração do memorial para a Cloudflare

A branch `codex/cloudflare` parte de `898a44d` da `davy`. A preparação e os testes foram locais. A publicação e a troca de domínio são etapas manuais descritas abaixo.

## O que mudou

- O Wrangler entrega apenas os arquivos em `public/`. O site continua em HTML, CSS e JavaScript. As URLs com `.html` continuam respondendo diretamente. `public/_redirects` resolve a raiz e os diretórios de aulas e `public/404.html` é a página de erro.
- `public/_headers` contém a CSP e os demais cabeçalhos de segurança, o cache longo de imagens e a política de cache de CSS e JS. O admin recebe `no-store`, `noindex, nofollow` e `no-referrer`. O Worker aplica os cabeçalhos globais também às respostas da API.
- `worker.mjs` e o Express em `server.js` usam as mesmas regras em `api/_duvidas-core.js`. O envio segue encerrado (POST 410). GET e HEAD exigem autenticação Bearer. JSON lista os registros do mais recente para o mais antigo pela ordem do arquivo. `?format=csv` exporta na ordem do arquivo com BOM UTF-8 e neutralização de fórmulas. A rota local antiga `/api/duvidas/csv` continua disponível no Express.
- A função anterior usava um arquivo efêmero em `/tmp` na Vercel. O Worker inicia com um arquivo lógico vazio. Se você possui uma cópia das dúvidas, pode disponibilizá-la em KV para leitura autenticada. O Express continua lendo `db/duvidas.json` localmente.
- Na branch de migração, `vercel.json` serve apenas para desativar os deploys da integração Git da Vercel para `codex/cloudflare`.

## Segredos, variáveis e bindings

| Nome | Onde | Finalidade |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Secret do Worker ou variável de ambiente no Express | Autoriza a exportação de dúvidas. A ausência desativa a leitura com 503. |
| `DUVIDAS_ARQUIVO` | Binding KV opcional | Contém a chave privada `duvidas.json` com um array de registros históricos. Quando o binding é configurado, uma chave ausente ou inválida gera 503. |
| `ASSETS` | Binding de Static Assets | O Wrangler o configura a partir de `public/`. |
| `PORT` | Express local | Escolhe a porta do servidor de desenvolvimento. |
| `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` | Ambiente de automação, opcional | Credencial e identificador da conta para execução sem login interativo. |

Para testar a autenticação local do Worker, defina `ADMIN_PASSWORD` em um arquivo `.dev.vars` na raiz. Esse arquivo, o estado local do Wrangler e o banco do Express estão no `.gitignore`. Use apenas dados fictícios nos testes.

## O que foi testado

Em 10/12/2026, com Node.js 24.22.3, Wrangler 4.173.1 e `wrangler dev --local`:

| Verificação | Resultado |
| --- | --- |
| Conteúdo | As 792 URLs de arquivos do site responderam 200 e o conteúdo recebido coincidiu byte a byte com a cópia de trabalho em `public/`. A raiz, o diretório de uma aula e a página dinâmica com parâmetros também retornaram o HTML esperado. Uma URL inexistente retornou o HTML de erro com status 404. |
| Cabeçalhos | Conferidos os cinco cabeçalhos globais, o cache de imagens de aulas, imagens do site, favicon, JS e CSS, as regras específicas do admin e os cabeçalhos da API. |
| API sem senha configurada | GET e HEAD 503, POST 410 e PUT 405 com `Allow`, inclusive em navegação de navegador simulada com `Sec-Fetch-Mode: navigate`. |
| API com senha temporária | Sem Bearer ou com senha inválida, 401 com `WWW-Authenticate: Bearer`. Com senha válida, JSON e CSV retornaram 200, tanto vazios como com dois registros fictícios em KV local. Conferidos a ordem dos registros, o escape de aspas, o BOM, a neutralização de fórmulas e HEAD sem corpo. |
| Express local | Leitura de dois registros fictícios, autenticação, HEAD, JSON e CSV, incluindo a rota antiga de exportação. |
| Preparação da publicação | Instalação limpa com `npm ci`, empacotamento com `npx wrangler deploy --dry-run` e ensaio da atualização de URLs em uma cópia do site. |

Para repetir uma verificação rápida na raiz do repositório:

```sh
npm ci
npm run dev:worker
```

Em outro terminal, com o Wrangler na porta padrão:

```sh
curl -I http://localhost:8787/
curl -I http://localhost:8787/admin.html
curl -i -X POST http://localhost:8787/api/duvidas
curl -i http://localhost:8787/api/duvidas
curl -I http://localhost:8787/pagina-inexistente
```

## Publicar quando estiver pronto

1. Use uma conta Cloudflare com acesso a Workers e ao domínio escolhido, Node.js 22.19 ou superior, npm e Python 3. Na raiz do clone:

   ```sh
   git switch codex/cloudflare
   npm ci
   npx wrangler login
   npx wrangler whoami
   ```

   Confira a conta e o nome `prof-henrique-elfes` em `wrangler.jsonc`. Se já houver outro Worker com esse nome na conta, escolha um nome livre antes de continuar.

2. Escolha o endereço HTTPS definitivo do memorial. Antes do primeiro deploy, atualize as canônicas, Open Graph, JSON-LD, sitemap, robots e os geradores. O comando abaixo pede o domínio que você controla, por exemplo `memorial.seudominio.com.br`. As citações históricas do inventário em `public/js/acervo-data.js` conservam as URLs das fontes.

   ```sh
   read -r -p "Domínio definitivo (sem https://): " dominio
   python3 -B tools/site/definir_dominio.py "https://$dominio"
   git diff --stat
   ```

   As URLs existentes usam o endereço anterior até a execução desse comando. O subdomínio `vercel.app` pertence à Vercel. Para usar Workers com um endereço próprio, escolha um domínio seu.

3. **Somente se houver registros para importar**, prepare um arquivo privado cujo conteúdo seja um array JSON no formato de `db/duvidas.json`. Se você só tiver uma exportação JSON da API, extraia o array `duvidas` e inverta a ordem antes da importação. No projeto antigo, `/tmp` era efêmero. A implantação do Worker não recupera esse arquivo. Crie o namespace e grave a cópia privada:

   ```sh
   npx wrangler kv namespace create DUVIDAS_ARQUIVO --binding DUVIDAS_ARQUIVO --update-config
   read -r -p "Caminho do arquivo JSON privado: " arquivo
   npx wrangler kv key put duvidas.json --binding DUVIDAS_ARQUIVO --path "$arquivo" --remote
   ```

   Confira o binding em `kv_namespaces` no `wrangler.jsonc`. Use um arquivo fora de `public/` e do controle de versão. Sem acervo para importar, prossiga diretamente ao passo 4.

4. Publique primeiro no endereço de teste `workers.dev`, antes de associar o domínio. O primeiro comando simula e o segundo publica. Se a conta ainda não tiver um subdomínio Workers, siga a solicitação do Wrangler para registrá-lo. O comando do segredo solicita o valor interativamente. Execute-o se quiser habilitar a leitura administrativa.

   ```sh
   npx wrangler deploy --dry-run
   npx wrangler deploy
   npx wrangler secret put ADMIN_PASSWORD
   ```

   Copie a URL HTTPS exibida pelo deploy. Confira a inicial, uma aula, o admin e o retorno 410. Em `/admin.html`, valide também a exportação com a senha definida.

   ```sh
   read -r -p "URL workers.dev exibida pelo deploy (sem barra final): " origem
   curl -I "$origem/"
   curl -I "$origem/aulas/m1-aula1-o-sagrado/"
   curl -I "$origem/admin.html"
   curl -i -X POST "$origem/api/duvidas"
   ```

5. **Aponte o domínio na janela de troca.** O domínio precisa estar em uma zona ativa da sua conta Cloudflare. Se o DNS está em outro provedor, adicione a zona à Cloudflare, confira a cópia dos registros (inclusive MX e TXT), siga as instruções de nameservers e DNSSEC no registrador e aguarde a zona ficar ativa. Mantenha o apontamento do site anterior durante essa preparação.

   Anote o tipo, nome, valor, TTL e estado do proxy do registro atual do hostname do memorial para poder restaurá-lo. Um CNAME existente para a Vercel no mesmo hostname impede a criação do Custom Domain. Remova esse CNAME apenas na janela de troca. No nível principal de `wrangler.jsonc`, acrescente o campo abaixo, substituindo o exemplo pelo domínio informado no passo 2 e ajustando a vírgula entre campos.

   ```jsonc
   "routes": [
     { "pattern": "memorial.seudominio.com.br", "custom_domain": true }
   ]
   ```

   ```sh
   npx wrangler deploy
   curl -I "https://$dominio/"
   curl -I "https://$dominio/admin.html"
   curl -i -X POST "https://$dominio/api/duvidas"
   curl -fsS "https://$dominio/robots.txt"
   ```

   A Cloudflare cria o registro DNS e emite o certificado para o Custom Domain. Confira o status em **Workers & Pages → prof-henrique-elfes → Settings → Domains & Routes** e valide HTTPS, a aula, o sitemap e as URLs canônicas no hostname definitivo. Registre as alterações do domínio e da configuração em `codex/cloudflare`.

   Para voltar ao apontamento anterior, remova a associação do Custom Domain no painel e o campo correspondente em `wrangler.jsonc`, restaure o registro DNS anotado e valide HTTPS no site anterior. Conserve o projeto e os domínios configurados na Vercel durante a troca.

[Documentação da Cloudflare sobre Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
