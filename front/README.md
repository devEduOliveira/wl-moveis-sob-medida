# WL Móveis Sob Medida (site)

Site estático em **Angular 11.2.14** (CLI 11.2.19, TypeScript 4.0.8) com prerender via `@nguniversal`, em **Node 16** (`.nvmrc`), localmente, no CI e no deploy.

## Como rodar

```
npm ci                # instala as dependências (versões travadas no package-lock.json)
npm start             # ng serve em http://localhost:4200
npm run build:prod    # build de produção em dist/wl-moveis-sob-medida-front/browser
npm run prerender     # build + um HTML por rota listada em routes.txt (+ 404.html)
npm run serve:ssr     # servidor SSR local (http://localhost:4200)
npm run test:ci       # testes (Karma, ChromeHeadless)
npm run format -- <arquivos>   # Prettier do projeto
```

## Como trocar o conteúdo

- Telefone, WhatsApp, endereço, Instagram, horário e **URL do site** (`urlSite`): só em `src/app/core/config/site.config.ts` (valores de exemplo por enquanto). Trocar o domínio ali atualiza canonical, Open Graph, JSON-LD, `robots.txt`, `sitemap.xml` e `llms.txt`.
- SEO (title e description) de cada página: `src/app/core/seo/seo.rotas.ts`; as páginas de projeto montam o seu a partir de `PROJETOS` (`portfolio.utils.ts`). O `SeoService` grava title, description, canonical, Open Graph, Twitter Card e o JSON-LD da empresa no HTML de cada rota pré-renderizada.
- `robots.txt`, `sitemap.xml`, `site.webmanifest` e `llms.txt` são gerados antes de cada build por `scripts/gerar-arquivos-raiz.js` (em `src/gerado/`, fora do git). O texto do `llms.txt` fica em `src/llms.modelo.txt`, com `{{campo}}` para os dados do `site.config.ts`.
- Projeto novo no portfólio: acrescente `/portfolio/<slug>` em `routes.txt` (vai para o prerender e para o sitemap) e gere a imagem de compartilhamento em `src/assets/img/compartilhado/og/` (veja o README dessa pasta).
- Cores, fontes e espaçamentos: só em `src/styles/_tokens.scss`. Nenhum outro estilo usa valor literal.
- Textos e imagens: `src/assets/conteudo/` (imagens sempre com `alt`).
- Foto nova: salve em `src/assets/img/<pasta>/<nome>-1600.webp` (ou na maior largura que tiver) e rode `npm i --no-save sharp@0.32 && node scripts/gerar-imagens.js`. O script cria as versões de 480, 720, 960 e 1600 px em WebP e AVIF e atualiza `src/app/core/utils/dimensoes-imagens.ts` (proporção para o `width`/`height`). Nos templates, use `imagemResponsiva()` (`core/utils/imagem.util.ts`) num `<picture>` com `<source type="image/avif">`, `sizes` com a largura em que a foto aparece de verdade e `loading="lazy"` abaixo da dobra. Só a foto do hero da home tem `fetchpriority="high"`.
- Fontes: os arquivos ficam em `src/assets/fontes/` (Playfair Display e Manrope, latin, licença OFL) e são declarados no `<style>` do `src/index.html`, com `font-display: swap` e `preload`.
- Páginas: uma pasta por página em `src/app/features/<página>/`, carregada sob demanda em `src/app/app-routing.module.ts`. Ao criar página nova, acrescente a rota em `routes.txt` para ela ser prerenderizada.

## Como publicar

- **CI:** `.github/workflows/ci.yml` (na raiz do repositório) roda em `front/` a cada push e pull request, com o Node do `.nvmrc`: `npm ci`, `prettier --check .`, build de produção, prerender e testes.
- **Vercel:** o deploy é feito pelo GitHub Actions (job `deploy`, só em push na `main`): o site é gerado com o mesmo Node 16 e a pasta pronta é enviada com `vercel deploy --prebuilt --prod`. A Vercel não faz build (ela não oferece mais Node 14/16 e o webpack 4 do Angular 11 falha nos Node novos). Cadastre nos segredos do repositório `VERCEL_TOKEN`, `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID` (nunca no código; veja `.env.example`). O deploy não foi executado aqui: a primeira publicação valida o fluxo.

## Estrutura

`core/` (config, serviços, layout), `shared/` (UI reutilizável), `features/` (uma por página), `styles/` (tokens e base), `assets/conteudo/`. Regras de dependência em `src/app/README.md`.
