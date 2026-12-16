/**
 * Gera a imagem de compartilhamento (Open Graph, 1200x630 JPG) de um projeto a partir da foto de 1600 px.
 * O sharp não é dependência do projeto: instale só na hora (`npm i --no-save sharp@0.32`).
 *
 * Uso: node scripts/gerar-og.js <slug> <caminho da foto em assets/img, sem a largura e a extensão>
 * Ex.: node scripts/gerar-og.js quarto-casal portfolio/quarto-casal/quarto-de-casal-bege-01
 */
const path = require('path');
const sharp = require('sharp');

const [slug, foto] = process.argv.slice(2);
if (!slug || !foto) {
  console.error('Uso: node scripts/gerar-og.js <slug> <foto>');
  process.exit(1);
}
const img = path.join(__dirname, '..', 'src', 'assets', 'img');
const destino = path.join(img, 'compartilhado', 'og', `${slug}.jpg`);
sharp(path.join(img, `${foto}-1600.webp`))
  .resize(1200, 630, { fit: 'cover', position: sharp.strategy.attention })
  .jpeg({ quality: 78, mozjpeg: true })
  .toFile(destino)
  .then((info) => console.log(`${destino} (${Math.round(info.size / 1024)} KB)`));
