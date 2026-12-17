# Imagens de compartilhamento dos projetos

Uma por projeto, com o nome do `slug` (`<slug>.jpg`): 1200x630, JPG (o WhatsApp não mostra WebP em todos os aparelhos), até ~100 KB.
São recortes da capa do projeto (versão de 1600 px), e o teste `src/seo.spec.ts` falha se faltar a de algum projeto.

Para gerar a de um projeto novo (o sharp é instalado só na hora, sem entrar no `package.json`):

```bash
npm i --no-save sharp@0.32
node scripts/gerar-og.js <slug> portfolio/<slug>/<foto>
```
