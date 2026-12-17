/**
 * Gera as versões responsivas de cada foto de src/assets/img e o mapa de dimensões usado no width/height dos <img>.
 *
 * Para cada foto `<nome>-<largura>.webp`, parte da maior largura existente e cria o que faltar entre 480, 720, 960 e 1600 px
 * (sem ampliar além do arquivo de origem), em WebP (qualidade 80) e AVIF (qualidade 50, ~20 a 40% menor que o WebP).
 * Arquivos que já existem não são refeitos. No fim, reescreve src/app/core/utils/dimensoes-imagens.ts.
 *
 * RECORTES lista as fotos que ganham também um recorte em retrato (`<nome>-retrato-<largura>`), para o celular em pé: a foto
 * de paisagem, com object-fit: cover numa tela alta, seria desenhada bem mais larga que a tela e precisaria de um arquivo
 * enorme para ficar nítida.
 *
 * O sharp não é dependência do projeto: instale só na hora (`npm i --no-save sharp@0.32`) e rode `node scripts/gerar-imagens.js`.
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const RAIZ = path.join(__dirname, '..');
const IMG = path.join(RAIZ, 'src', 'assets', 'img');
const MAPA = path.join(RAIZ, 'src', 'app', 'core', 'utils', 'dimensoes-imagens.ts');
const LARGURAS = [480, 720, 960, 1600];
const PADRAO = /^(.+)-(\d+)\.webp$/;

/** nome -> proporção (largura / altura) do recorte central em retrato; larguras de 480 e 720 px. */
const RECORTES = { 'portfolio/cozinha-gourmet/cozinha-planejada-verde-com-ilha-01': 9 / 16 };
const LARGURAS_RETRATO = [480, 720];

async function gerarRecortes() {
  let criados = 0;
  for (const [nome, proporcao] of Object.entries(RECORTES)) {
    const origem = path.join(IMG, `${nome}-1600.webp`);
    const { width, height } = await sharp(origem).metadata();
    const largura = Math.round(height * proporcao);
    const area = { left: Math.round((width - largura) / 2), top: 0, width: largura, height };
    for (const l of LARGURAS_RETRATO) {
      for (const formato of ['webp', 'avif']) {
        const destino = path.join(IMG, `${nome}-retrato-${l}.${formato}`);
        if (fs.existsSync(destino)) {
          continue;
        }
        const base = sharp(origem).extract(area).resize({ width: l });
        await (formato === 'webp' ? base.webp({ quality: 80, effort: 6 }) : base.avif({ quality: 50, effort: 6 })).toFile(destino);
        criados++;
      }
    }
  }
  return criados;
}

function listar(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? listar(p) : [p];
  });
}

async function main() {
  const recortes = await gerarRecortes();
  // nome (relativo a assets/img, sem largura) -> maior largura existente
  const fotos = new Map();
  for (const arquivo of listar(IMG)) {
    const m = PADRAO.exec(path.relative(IMG, arquivo).split(path.sep).join('/'));
    if (m) {
      fotos.set(m[1], Math.max(fotos.get(m[1]) || 0, Number(m[2])));
    }
  }

  const dimensoes = {};
  let criados = recortes;
  for (const [nome, maior] of [...fotos.entries()].sort()) {
    const origem = path.join(IMG, `${nome}-${maior}.webp`);
    const meta = await sharp(origem).metadata();
    dimensoes[nome] = [meta.width, meta.height];
    for (const largura of LARGURAS.filter((l) => l <= maior)) {
      for (const formato of ['webp', 'avif']) {
        const destino = path.join(IMG, `${nome}-${largura}.${formato}`);
        if (fs.existsSync(destino)) {
          continue;
        }
        const base = sharp(origem).resize({ width: largura, withoutEnlargement: true });
        await (formato === 'webp' ? base.webp({ quality: 80, effort: 6 }) : base.avif({ quality: 50, effort: 6 })).toFile(destino);
        criados++;
      }
    }
  }

  const linhas = Object.entries(dimensoes)
    .map(([nome, [w, h]]) => `  '${nome}': [${w}, ${h}],`)
    .join('\n');
  fs.writeFileSync(
    MAPA,
    `// Gerado por scripts/gerar-imagens.js: não edite à mão.\n` +
      `/** Largura e altura (px) da maior versão de cada foto de assets/img: dá a proporção para o width/height dos <img>. */\n` +
      `export const DIMENSOES_IMAGENS: { [nome: string]: [number, number] } = {\n${linhas}\n};\n`
  );
  console.log(`${criados} arquivos criados; ${fotos.size} fotos no mapa de dimensões.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
