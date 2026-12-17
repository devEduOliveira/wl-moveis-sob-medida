/**
 * Gera os arquivos da raiz do site a partir do SITE_CONFIG (src/app/core/config/site.config.ts) e do routes.txt,
 * para que a URL base e os dados da empresa fiquem num lugar só:
 *   robots.txt, sitemap.xml, site.webmanifest e llms.txt (a partir de src/llms.modelo.txt).
 * Grava em src/gerado/ (fora do git); o angular.json copia essa pasta para a raiz do build.
 * Roda sozinho antes de `npm start`, `npm run build*` e `npm run prerender` (scripts "pre" do package.json).
 *
 * Com `--pos-prerender`, copia a página 404 pré-renderizada (404/index.html) para 404.html, o nome que as hospedagens
 * estáticas (Vercel, Netlify, Cloudflare Pages) servem com status 404.
 */
const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const RAIZ = path.join(__dirname, '..');
const SAIDA = path.join(RAIZ, 'src', 'gerado');
const DIST = path.join(RAIZ, 'dist', 'wl-moveis-sob-medida-front', 'browser');

/** Rotas pré-renderizadas que não são canônicas: ficam fora do sitemap. */
const FORA_DO_SITEMAP = new Set(['/inicio', '/contato', '/404']);

function lerSiteConfig() {
  const arquivo = path.join(RAIZ, 'src', 'app', 'core', 'config', 'site.config.ts');
  const js = ts.transpileModule(fs.readFileSync(arquivo, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2018 },
  }).outputText;
  const modulo = { exports: {} };
  new Function('module', 'exports', js)(modulo, modulo.exports);
  return modulo.exports.SITE_CONFIG;
}

function lerRotas() {
  return fs
    .readFileSync(path.join(RAIZ, 'routes.txt'), 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.startsWith('/'));
}

function url(base, caminho) {
  return base.replace(/\/+$/, '') + caminho;
}

function sitemap(base, rotas) {
  const linhas = rotas
    .filter((r) => !FORA_DO_SITEMAP.has(r))
    .map((r) => `  <url><loc>${url(base, r)}</loc></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${linhas}\n</urlset>\n`;
}

function robots(base) {
  return ['User-agent: *', 'Allow: /', 'Disallow: /design-system', '', `Sitemap: ${url(base, '/sitemap.xml')}`, ''].join('\n');
}

function manifest(site) {
  return (
    JSON.stringify(
      {
        name: site.nome,
        short_name: 'WL Móveis',
        description: site.descricao,
        lang: 'pt-BR',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#f7f4ef',
        theme_color: site.corTema,
        icons: [
          { src: '/assets/icones/icone-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/assets/icones/icone-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/assets/icones/icone-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      null,
      2
    ) + '\n'
  );
}

/** Troca cada {{campo}} (ou {{grupo.campo}}) pelo valor do SITE_CONFIG; listas viram "a, b e c". */
function llms(site) {
  const modelo = fs.readFileSync(path.join(RAIZ, 'src', 'llms.modelo.txt'), 'utf8');
  const valores = { ...site, urlSite: site.urlSite.replace(/\/+$/, '') };
  const texto = modelo
    .split('\n')
    .filter((l) => !l.startsWith('<!--'))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/\{\{([\w.]+)\}\}/g, (_, chave) => {
      const valor = chave.split('.').reduce((o, k) => (o == null ? undefined : o[k]), valores);
      if (valor == null) {
        throw new Error(`llms.modelo.txt: o campo {{${chave}}} não existe no SITE_CONFIG`);
      }
      return Array.isArray(valor) ? valor.join(', ').replace(/, ([^,]*)$/, ' e $1') : String(valor);
    });
  return texto;
}

function gerar() {
  const site = lerSiteConfig();
  const rotas = lerRotas();
  fs.mkdirSync(SAIDA, { recursive: true });
  const arquivos = {
    'robots.txt': robots(site.urlSite),
    'sitemap.xml': sitemap(site.urlSite, rotas),
    'site.webmanifest': manifest(site),
    'llms.txt': llms(site),
  };
  for (const [nome, conteudo] of Object.entries(arquivos)) {
    fs.writeFileSync(path.join(SAIDA, nome), conteudo);
  }
  console.log(`Arquivos da raiz gerados em src/gerado: ${Object.keys(arquivos).join(', ')}`);
}

/**
 * Com `inlineCritical`, o build do navegador já põe no index.html o CSS crítico da página vazia, e o prerender põe o CSS
 * crítico da página de verdade logo depois: o primeiro bloco fica repetido. Deixa só o último (o da página).
 */
function removerCssCriticoRepetido(html) {
  const blocos = html.match(/<style>\*\{margin:0[\s\S]*?<\/style>/g) || [];
  return blocos.slice(0, -1).reduce((h, bloco) => h.replace(bloco, ''), html);
}

function htmlsPrerenderizados(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === 'assets' ? [] : htmlsPrerenderizados(p);
    return e.name === 'index.html' ? [p] : [];
  });
}

function posPrerender() {
  const paginas = htmlsPrerenderizados(DIST);
  paginas.forEach((f) => fs.writeFileSync(f, removerCssCriticoRepetido(fs.readFileSync(f, 'utf8'))));
  const origem = path.join(DIST, '404', 'index.html');
  if (!fs.existsSync(origem)) {
    throw new Error('A rota /404 não foi pré-renderizada (confira o routes.txt).');
  }
  fs.copyFileSync(origem, path.join(DIST, '404.html'));
  console.log(`CSS crítico repetido removido de ${paginas.length} páginas; 404.html criado a partir de /404.`);
}

if (require.main === module) {
  if (process.argv.includes('--pos-prerender')) {
    posPrerender();
  } else {
    gerar();
  }
}

module.exports = { lerSiteConfig, lerRotas, sitemap, robots, manifest, llms, removerCssCriticoRepetido };
