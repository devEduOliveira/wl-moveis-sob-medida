# WL Móveis Sob Medida (site)

Site estático em **Angular 11.2.14** (CLI 11.2.19, TypeScript 4.0.8) com prerender via `@nguniversal`, em **Node 16** (`.nvmrc`), localmente, no CI e no deploy.

## Como rodar

```
npm ci                # instala as dependências (versões travadas no package-lock.json)
npm start             # ng serve em http://localhost:4200
npm run build:prod    # build de produção em dist/wl-moveis-sob-medida-front/browser
npm run prerender     # build + um HTML por rota listada em routes.txt
npm run serve:ssr     # servidor SSR local (http://localhost:4200)
npm run test:ci       # testes (Karma, ChromeHeadless)
npm run format -- <arquivos>   # Prettier do projeto
```

## Como trocar o conteúdo

- Telefone, WhatsApp, endereço, Instagram e URL do site: só em `src/app/core/config/site.config.ts` (valores de exemplo por enquanto).
- Cores, fontes e espaçamentos: só em `src/styles/_tokens.scss`. Nenhum outro estilo usa valor literal.
- Textos e imagens: `src/assets/conteudo/` (imagens sempre com `alt`).
- Páginas: uma pasta por página em `src/app/features/<página>/`, carregada sob demanda em `src/app/app-routing.module.ts`. Ao criar página nova, acrescente a rota em `routes.txt` para ela ser prerenderizada.

## Como publicar

- **CI:** `.github/workflows/ci.yml` (na raiz do repositório) roda em `front/` a cada push e pull request, com o Node do `.nvmrc`: `npm ci`, `prettier --check .`, build de produção, prerender e testes.
- **Vercel:** o deploy é feito pelo GitHub Actions (job `deploy`, só em push na `main`): o site é gerado com o mesmo Node 16 e a pasta pronta é enviada com `vercel deploy --prebuilt --prod`. A Vercel não faz build (ela não oferece mais Node 14/16 e o webpack 4 do Angular 11 falha nos Node novos). Cadastre nos segredos do repositório `VERCEL_TOKEN`, `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID` (nunca no código; veja `.env.example`). O deploy não foi executado aqui: a primeira publicação valida o fluxo.

## Estrutura

`core/` (config, serviços, layout), `shared/` (UI reutilizável), `features/` (uma por página), `styles/` (tokens e base), `assets/conteudo/`. Regras de dependência em `src/app/README.md`.
