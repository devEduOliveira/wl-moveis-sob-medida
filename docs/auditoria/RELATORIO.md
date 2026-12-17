# Auditoria do site WL Móveis sob Medida

Data: 16/12/2026 · Commit auditado: `977429c` (main) · Escopo: `front/` (Angular) e `back/` (Spring Boot)

**Como foi medido.** Não havia URL de produção: a URL configurada no projeto (`wl-moveis-sob-medida.vercel.app`) responde `404 DEPLOYMENT_NOT_FOUND`. Por isso rodei o build de produção com prerender (`npm run prerender`, Node 16, igual ao CI) e servi o `dist/` com um servidor estático que entrega brotli/gzip pré-comprimidos, cache imutável nos arquivos com hash, `no-cache` no HTML e URLs limpas, como uma hospedagem bem configurada. Ferramentas: Playwright 1.57 com Chrome 143, Lighthouse 12, axe-core 4, gitleaks, npm audit/outdated e depcheck. Tudo o que foi gerado está nesta pasta (`auditoria/`).

**Atualização (rodada mobile, PRs #22 a #25):** o antes/depois do Lighthouse por rota, as capturas novas e o que ficou abaixo da meta estão na [seção 13](#13-rodada-mobile).

---

## 1. Resumo executivo

O site está bem construído: tem design system consistente, nenhuma quebra de layout ou scroll horizontal nas 144 capturas (16 rotas × 9 resoluções), prerender estático de 14 rotas, desktop com Lighthouse de 97 a 100 e nenhum segredo no repositório. **Mas ainda não pode ir ao ar.** O formulário de orçamento é simulado e não envia nada (`environment.prod.ts:5`); telefone, e-mail, endereço e Instagram são fictícios (`site.config.ts:7-11`); os depoimentos são inventados e há fotos de banco apresentadas como "nossa oficina". No SEO, todas as páginas têm o mesmo `<title>`, nenhuma tem meta description, e faltam sitemap, robots.txt, favicon e dados estruturados. A raiz `/` é um HTML vazio. No mobile, a performance vai de 77 a 94 (LCP de 4,8 s na home), puxada pelo Google Fonts bloqueante e por imagens maiores que o necessário. O Angular 11 e o Node 16 estão fora de suporte (116 vulnerabilidades no npm audit, 22 em dependências de produção). O back-end é um template de "Tarefas" sem relação com o site.

| Área | Nota | Em uma linha |
|---|---|---|
| Visual | **7/10** | Elegante e consistente, sem quebras; faltam logotipo, fotos reais e acabamento em detalhes (hero borrado no celular, upload nativo, alvos de toque pequenos) |
| Código | **6/10** | Organização core/shared/features boa, TS estrito, OnPush; Angular 11 fora de suporte, código morto do template e back-end sem uso |
| Performance | **7/10** | Desktop 97 a 100; mobile 77 a 94; fontes bloqueantes (~1,9 s) e ~540 KB de imagem a mais na home mobile |
| Segurança | **5/10** | Sem segredos e site estático; dependências fora de suporte, sem headers de segurança, formulário sem anti-spam, subdomínio da Vercel livre para outra pessoa registrar |
| SEO | **3/10** | Prerender existe (ótimo), mas título único, sem description, canonical, sitemap, robots, JSON-LD ou favicon, e raiz vazia |
| Distribuição | **1/10** | Nada configurado ainda: sem domínio, sem deploy, sem Search Console, sem Perfil da Empresa e NAP fictício |

---

## 2. Tabela de problemas

Severidade: **crítico** impede ir ao ar · **alto** prejudica muito conversão, ranqueamento ou segurança · **médio** · **baixo**. Esforço: **P** (até 2 h) · **M** (até 1 dia) · **G** (mais de 1 dia).

| # | Área | Problema | Evidência | Sev. | Como corrigir | Esf. |
|---|---|---|---|---|---|---|
| 1 | Código/Negócio | Formulário de orçamento **não envia nada**: sem endpoint, a resposta é simulada e aparece "modo de demonstração" | `front/src/environments/environment.prod.ts:5`, `front/src/app/features/orcamento/orcamento.service.ts:26-28`; teste: 0 requisições POST ao enviar ([09](screenshots/interacoes/09-celular-orcamento-resultado.png)) | crítico | Configurar Web3Forms/Formspree (ou uma função serverless) em `orcamentoEndpoint`. Confirmar no plano se o upload de arquivos está incluído; nesses serviços costuma ser recurso pago | P |
| 2 | Conteúdo | Telefone, WhatsApp, e-mail, endereço e Instagram **fictícios** publicados no rodapé, no contato e no mapa | `front/src/app/core/config/site.config.ts:7-11`; [A9](screenshots/anotadas/A9-desktop-home-contato-exemplo.png), [A6](screenshots/anotadas/A6-celular-rodape-alvos.png) | crítico | Preencher com os dados reais (os mesmos do Perfil da Empresa no Google) | P |
| 3 | Conteúdo/Jurídico | **Depoimentos inventados** (nomes fictícios) e inconsistentes entre a home e a página (Rafael tem nota 5 na home e 4 na página; Camila é "Quarto" na home e "Escritório" na página), com fotos do Unsplash | `inicio.conteudo.ts:101-105` × `depoimentos.conteudo.ts:14-33`; [A5](screenshots/anotadas/A5-desktop-depoimentos-ficticios.png) | crítico | Remover até ter depoimentos reais (com autorização). Usar uma única fonte de dados, de preferência avaliações do Google | P |
| 4 | Conteúdo | "Nossa oficina" com foto de banco; números de **exemplo** (10+, 200+, "5 anos de garantia") | `sobre.conteudo.ts:29`, `site.config.ts:14-19`, `CREDITOS.md`; [A8](screenshots/anotadas/A8-desktop-sobre-foto-banco.png) | crítico | Fotografar a oficina real; confirmar os números (a garantia gera obrigação legal) | P |
| 5 | SEO | **Mesmo `<title>` em todas as 15 páginas** e **nenhuma meta description** | `front/src/index.html:5`; `grep '<title>'` no dist: 15× "WL Móveis sob Medida"; Lighthouse `meta-description` falha em 30/30 execuções | alto | Serviço de SEO (Title + Meta) chamado por rota (`data` da rota ou em cada página); o prerender já grava o resultado no HTML | M |
| 6 | SEO | A raiz `/` é um **HTML vazio** (`<app-root></app-root>`, 1,7 KB) que redireciona no JavaScript para `/inicio` | `app-routing.module.ts:8`, `routes.txt` (sem `/`); [17](screenshots/interacoes/17-raiz-sem-javascript.png) | alto | Servir a home em `/` (rota `''` com a página inicial e `/` no `routes.txt`) e 301 de `/inicio` para `/`, ou ao menos 301 no host de `/` para `/inicio` | P |
| 7 | SEO | Sem `robots.txt`, `sitemap.xml`, `canonical`, favicon, `apple-touch-icon` e manifest; `/favicon.ico` dá 404 no console | `find` no projeto: nenhum arquivo; Lighthouse `errors-in-console` (404) | alto | Criar os arquivos e servir na raiz (glob em `angular.json`, como foi feito com o `llms.txt`); `<link rel="canonical">` por rota | P |
| 8 | SEO local | **Sem dados estruturados** (JSON-LD LocalBusiness/HomeAndConstructionBusiness) | `grep ld+json` no dist: 0 | alto | Inserir o JSON-LD da seção 7.3 no `index.html` (dados reais) | P |
| 9 | SEO/Social | Open Graph incompleto: `og:title` igual em todas as páginas, sem `og:description` e `og:url`, e `og:image` aponta para um domínio que hoje dá 404 (sem imagem no WhatsApp) | `index.html:15-22`; `curl` em `wl-moveis-sob-medida.vercel.app` → 404 | alto | OG por rota (título, descrição, URL, imagem do projeto) no mesmo serviço de SEO; domínio definitivo | M |
| 10 | Segurança | Subdomínio `wl-moveis-sob-medida.vercel.app` **não pertence a nenhum deploy** (`x-vercel-error: DEPLOYMENT_NOT_FOUND`), mas é usado no `og:image` e no `urlSite`: outra pessoa pode criar um projeto com esse nome e assumir o endereço | `index.html:19`, `site.config.ts:13`; resposta HTTP 404 da Vercel | alto | Criar já o projeto na Vercel com esse nome (ou trocar para o domínio próprio em todos os lugares) | P |
| 11 | Segurança/Código | **Angular 11.2 (fim de suporte em 2022), Node 16 (fim em 2023), TypeScript 4.0**; npm audit: 116 vulnerabilidades (9 críticas, 50 altas), 22 em produção (2 críticas em `@nguniversal`, XSS/SSRF no Angular) | `front/package.json`, [npm-audit.json](npm-audit.json); `npm outdated` (Angular 22 disponível) | alto | Migrar por etapas até o Angular 19/20 (`ng update` versão a versão), trocar `@nguniversal` por `@angular/ssr` e Node para 22 LTS. O risco real hoje é menor porque o site é estático, sem SSR em produção | G |
| 12 | Segurança | Sem headers de segurança na hospedagem (CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) | `front/vercel.json` (só `outputDirectory` e `cleanUrls`) | alto | Usar o bloco `headers` da seção 9.3 | P |
| 13 | Segurança/LGPD | Formulário coleta dados pessoais e fotos **sem política de privacidade** e sem anti-spam (honeypot, captcha ou rate limit) | `orcamento-pagina.component.html:36-188` (nenhum campo oculto nem captcha); não existe rota de privacidade | alto | Página "Política de privacidade" (LGPD) com link no formulário e no rodapé; honeypot + Cloudflare Turnstile ou o anti-spam do serviço do formulário | M |
| 14 | Performance | **Google Fonts bloqueia a renderização**: ~925 ms só na CSS do Google (economia estimada de 1,9 s no mobile); na home, o LCP é o próprio H1, que espera a fonte | Lighthouse `render-blocking-resources` (29/30 execuções); [mobile-inicio.html](lighthouse/mobile-inicio.html) | alto | Hospedar os `.woff2` no próprio site (subset latin), `preload` das 2 fontes do primeiro desenho, `font-display: swap`, e cortar pesos não usados (Manrope 500, Playfair 600) | P |
| 15 | Performance | Imagens maiores que a tela: o mural da home declara `sizes="(min-width:768px) 50vw"`, mas a peça mede ~322 px (arquivo 2,2× a 2,9× maior); economia estimada de 539 KB na home mobile | `inicio-pagina.component.html:23`; `dados-visuais.json` (campo `sobra`); Lighthouse `image-delivery-insight` 539 KiB, `uses-responsive-images` 371 KiB | alto | Corrigir `sizes` de cada `<img>` conforme o grid real; gerar AVIF + WebP; no Angular novo, usar `NgOptimizedImage` | M |
| 16 | Visual | **Hero borrado no celular**: foto paisagem (original de até 1120 px) esticada com `object-fit: cover` para cobrir 100vh; a versão "1600" é ampliação do original | `inicio-pagina.component.scss:12,25`; `CREDITOS.md` ("as versões maiores que o original são ampliações"); [A1](screenshots/anotadas/A1-celular-home-hero.png) | alto | Foto vertical própria para o celular (`<picture>` com `media`) ou foto original em alta; não publicar ampliações | M |
| 17 | Performance | A foto que vira LCP na listagem do portfólio e nos depoimentos tem `loading="lazy"` (atrasa o LCP: 4,6 s no portfólio mobile) | `portfolio-pagina.component.html:32`; Lighthouse `lcp-lazy-loaded` | médio | Primeira linha sem `lazy` e com `fetchpriority="high"`; hero com `fetchpriority="high"` | P |
| 18 | Performance/Código | `SharedModule` (20 componentes, carrosséis, mapa, accordion) importado no `CoreModule`: tudo vai para o bundle inicial (main de 379 KB brutos / 88 KB brotli; 30 KB não usados) | `core.module.ts:13`; build: `main 378.85 kB`; Lighthouse `unused-javascript` 30 KiB | médio | Header/footer/WhatsApp no core; o resto importado só pelas features (ou componentes standalone após a migração) | M |
| 19 | Performance | 18 imagens duplicadas byte a byte (~0,9 MB no repositório); a foto do hero e a do projeto "cozinha-gourmet" são o mesmo arquivo com URLs diferentes (baixa duas vezes) | `md5sum` em `src/assets/img` (ver 4.4) | médio | Um arquivo por foto, referenciado de vários lugares | P |
| 20 | Performance/Código | Header sem OnPush escuta `window:scroll`: cada evento de rolagem dispara detecção de mudanças na árvore toda | `header.component.ts:84-87` (sem `changeDetection`) | médio | `OnPush` + listener fora da zona com `passive`, mudando o estado só ao cruzar o limiar | P |
| 21 | SEO | FAQ e Depoimentos **sem H1** e **sem nenhum link interno** apontando para elas (páginas órfãs) | axe `page-has-heading-one`; `grep` dos `href` no HTML da home: nenhum `/faq` nem `/depoimentos` | médio | H1 nas duas; links no rodapé ("Perguntas frequentes", "Depoimentos") | P |
| 22 | SEO | `/contato` é uma cópia pré-renderizada da home (conteúdo duplicado, 84.912 bytes idênticos) e URLs inexistentes respondem 200 com a home (soft 404) | `routes.txt:4`, `app-routing.module.ts:14,18`; teste: `/pagina-que-nao-existe` → 200 + `/inicio` | médio | 301 `/contato` → `/#contato` na hospedagem; página 404 de verdade (`**` → componente 404 e status 404 no host) | P |
| 23 | Acessibilidade | Menu mobile **não prende o foco**: depois do último item, o Tab vai para o conteúdo atrás do menu em tela cheia, e o Esc deixa de funcionar quando o foco sai do header | `interacoes.json` (`menuTab`: "FORA:SOLICITAR UM ORÇAMENTO"; `menuEsc`: aberto); `header.component.ts:104` | médio | Focus trap no menu aberto (`inert` no `main`/`footer`) e Esc no `document` | P |
| 24 | Acessibilidade/Toque | Alvos menores que 44 px: links do rodapé (36 px de altura), botão "Orçamento" do header (36 px), checkbox do aceite (24×24), abas do mostruário (34 px de largura), links do menu desktop (31 px) | `--alvo-p: 2.25rem` em `_tokens.scss:182`, `footer.component.scss:67`, `botao.component.scss:22`; `dados-visuais.json`; [A3](screenshots/anotadas/A3-desktop-orcamento-input-nativo.png), [A6](screenshots/anotadas/A6-celular-rodape-alvos.png), [A7](screenshots/anotadas/A7-celular-mostruario-aba.png) | médio | `--alvo-p` para 2.75rem; o rótulo da checkbox clicável com altura mínima de 44 px; padding nas abas | P |
| 25 | Acessibilidade | ARIA inválido nos carrosséis: `<li role="group">` dentro de `<ul>` (a lista deixa de ser lista) | axe `list` (serious) e `aria-allowed-role` em /inicio, /portfolio e /mostruario; `carrossel-antes-depois.component.html:3`, `carrossel-foco.component.html:12` | médio | Tirar o `role` do `li` (ou trocar `ul/li` por `div` com `role="group"`) | P |
| 26 | Acessibilidade | Sem link "pular para o conteúdo"; botão do WhatsApp fora de landmark | `interacoes.json` (`skipLink: false`); axe `region` | baixo | Skip link no topo; o botão do WhatsApp dentro de um `<aside>` | P |
| 27 | Visual | Botão flutuante do WhatsApp cobre texto no celular (orçamento, mostruário) | [A2](screenshots/anotadas/A2-celular-orcamento-whatsapp-cobre-texto.png); `whatsapp-flutuante.component.scss:7-8` | médio | Respiro inferior no `main` (≈ 80 px) no celular ou esconder o botão ao chegar no rodapé | P |
| 28 | Visual | Upload com `<input type=file>` nativo ("Choose Files / No file chosen"), destoando do resto | [A3](screenshots/anotadas/A3-desktop-orcamento-input-nativo.png); `orcamento-pagina.component.html:133-144` | médio | Área de soltar/selecionar estilizada (label grande + input visualmente oculto), em português | P |
| 29 | Conversão | Página do projeto tem uma frase e só "Voltar ao portfólio": nenhum CTA de orçamento nem ficha (padrões de MDF, ferragens, prazo, bairro) | [A4](screenshots/anotadas/A4-desktop-projeto-sem-cta.png); `projeto-pagina.component.html:4-7` | médio | CTA "Quero um projeto assim" → `/orcamento?ambiente=...`; ficha técnica e mais fotos | M |
| 30 | Upload | Validação do upload **só no navegador** e baseada no MIME que vem da extensão: HTML renomeado para `.jpg` é aceito; não há back-end que valide | `orcamento.utils.ts:26`; [A10](screenshots/anotadas/A10-celular-upload-arquivo-falso-aceito.png) | médio | Hoje o risco fica no serviço terceiro que recebe. Se houver back-end: validar a assinatura (magic bytes), reprocessar a imagem (remove EXIF/payload), limite no servidor, nome aleatório e bucket privado | M |
| 31 | Código | Código morto do template: enum/pipe/constantes de "Tarefa", `AuthService` + `AuthInterceptor` (não há login), `ApiService.get/post`, `AutofocoDirective`, `formatarData`, `conteudo.json` vazio + `AssetsServidorInterceptor`, `CardMaterial`/`CardProjeto` (só no design system), `VideoProjetoComponent` (nenhum projeto tem vídeo), `@angular/animations` sem uso | `shared/enums/status-tarefa.enum.ts`, `shared/pipes/rotulo-status.pipe.ts`, `shared/constants/rotulos.constant.ts`, `core/auth/`, `core/interceptors/auth.interceptor.ts`, `assets/conteudo/conteudo.json` (`{"paginas":[]}`), `package.json` | baixo | Apagar (com os specs) ou mover para um branch; manter só o que o site usa | P |
| 32 | Código | Back-end é um template de "Tarefas" (CRUD + job) **sem relação com o site**: não recebe orçamento, não tem upload nem CORS, o perfil `prod` usa `ddl-auto: validate` sem migrations (não sobe com banco vazio) e não é testado no CI | `back/README.md`, `TarefaController.java`, `application.yml:11`, `.github/workflows/ci.yml` (só front) | médio | Para este site: remover `back/` (ou arquivar). Se um dia precisar de API: endpoint de orçamento com validação, multipart limitado, rate limit, CORS restrito e Flyway | P |
| 33 | Código | README promete outra stack ("Angular última versão, standalone, NgOptimizedImage, blog em ngx-markdown, Serviços") | `README.md:3-11` | baixo | Atualizar o README para o que existe | P |
| 34 | Código | Restos do template e configurações frouxas: budgets de 1 MB/2 MB (o inicial tem 424 KB), rota `/design-system` publicada em produção, `CUSTOM_ELEMENTS_SCHEMA` no SharedModule inteiro (esconde erros de template), altura do header (72) repetida em 3 arquivos, ano do copyright fixo | `angular.json:48,76`, `app-routing.module.ts:17`, `shared.module.ts:64`, `app-routing.module.ts:22`, `portfolio-pagina.component.ts:51`, `mostruario-pagina.component.ts:59`, `layout.component.ts:21` | baixo | Budgets de 500 KB/800 KB; tirar `/design-system` do build de produção; schema só no módulo do comparador; uma constante para o header; ano dinâmico | P |
| 35 | Segurança/Privacidade | E-mail pessoal do autor exposto nos metadados de todos os commits de um repositório público; UUID de analytics do Angular CLI no `angular.json` | `git log --format='%ae'`; `angular.json:4` | baixo | `user.email` com o e-mail *noreply* do GitHub nos próximos commits; desligar o analytics do CLI | P |
| 36 | Visual/Marca | Sem logotipo (só "WL" em caixa + texto), sem favicon, amostras de MDF desenhadas em CSS e puxadores com fotos de banco | [A1](screenshots/anotadas/A1-celular-home-hero.png), [A7](screenshots/anotadas/A7-celular-mostruario-aba.png); `mostruario.conteudo.ts:4-9` | médio | Ver "o que falta para ter cara de marca premium" (3.3) | G |
| 37 | Performance | `min-height: 100vh` no hero (no iOS a barra de endereço muda a altura e corta o conteúdo); polyfills sem listeners passivos | `inicio-pagina.component.scss:12`; Lighthouse `uses-passive-event-listeners` | baixo | `100svh` com fallback; atualizar o zone.js na migração | P |
| 38 | Imagens | 21 imagens sem `width`/`height` (CLS evitado só pelo CSS); nenhum AVIF | `dados-visuais.json` (`temDimensoes:false`) | baixo | `width`/`height` em todas (ou `NgOptimizedImage`) | P |


---

## 3. Visual e responsividade

### 3.1 O que foi verificado e o resultado por resolução

Capturas de página inteira de 16 rotas em 9 resoluções (144 arquivos), com checagens automáticas em cada uma: scroll horizontal, elementos vazando a largura, texto cortado, imagens distorcidas ou pesadas, alvos de toque, alt, fontes e bytes transferidos (dados brutos em [`dados-visuais.json`](dados-visuais.json)). Também rodei o axe-core em 8 rotas a 390 e 1440 px e testes de interação ([`interacoes.json`](screenshots/interacoes/interacoes.json)).

| Resolução | Alt. da home (px) | Scroll horiz. (qualquer rota) | Alvos < 44px na home | Peso da home transferido* |
|---|---|---|---|---|
| 360x800 | 6151 | não | 4 | 446 KB |
| 390x844 | 6262 | não | 4 | 446 KB |
| 414x896 | 6390 | não | 4 | 446 KB |
| 768x1024 | 6894 | não | 4 | 708 KB |
| 820x1180 | 7167 | não | 4 | 708 KB |
| 1024x1366 | 6921 | não | 8 | 824 KB |
| 1366x768 | 6804 | não | 9 | 948 KB |
| 1440x900 | 6878 | não | 10 | 948 KB |
| 1920x1080 | 7083 | não | 10 | 948 KB |

\* Medido com DPR 1 e depois de rolar a página inteira (carrega as imagens lazy). Num celular real com DPR 2 a 3, o navegador escolhe arquivos maiores (o Lighthouse mobile, com DPR 1,75, mediu 930 KB na home).

**O que está bom (com evidência):**
- **Nenhum scroll horizontal e nenhum elemento vazando** em nenhuma das 144 combinações.
- **Nenhuma imagem distorcida**: todas usam `object-fit: cover` ou mantêm a proporção (`distorcida: false` em todas).
- **Todas as imagens têm `alt` descritivo** (`fotos.constant.ts`); as decorativas usam `alt=""`.
- **Contraste**: o axe não encontrou nenhuma violação de `color-contrast` nos temas claro e escuro; os tokens documentam a regra AA (`_tokens.scss:18-29`).
- **Foco visível**: outline sólido de 3 px em todos os itens tabuláveis (`interacoes.json` → `tabDesktop`); [10](screenshots/interacoes/10-desktop-foco-teclado-menu.png).
- **Formulário**: rótulos ligados por `for`/`id`, erros com `aria-describedby`, foco vai ao primeiro campo inválido (`orcFoco: "orc-nome"`), resumo com `role="alert"`; [07](screenshots/interacoes/07-celular-orcamento-erros.png).
- **Upload**: recusa GIF e PNG de 34 MB com mensagem clara, limita a 6 fotos, mostra preview, e o nome malicioso `"><img src=x onerror=alert(1)>.jpg` aparece como texto (o Angular escapa); [08](screenshots/interacoes/08-celular-orcamento-preenchido-com-fotos.png), [A10](screenshots/anotadas/A10-celular-upload-arquivo-falso-aceito.png).
- **Carrosséis do mostruário (MDF e puxadores)**: setas, contador (01/17 → 09/17), deslize, teclado (←/→/Home/End) e abas com `role="tablist"` funcionando; [03](screenshots/interacoes/03-celular-mostruario-mdf.png), [04](screenshots/interacoes/04-celular-mostruario-mdf-rolado.png), [05](screenshots/interacoes/05-celular-mostruario-madeirados.png), [06](screenshots/interacoes/06-celular-mostruario-puxadores.png).
- **Menu mobile**: abre em tela cheia, trava a rolagem do fundo (`body overflow: hidden`), `aria-expanded` correto, itens com 66 px de altura; [02](screenshots/interacoes/02-celular-menu-aberto.png).
- **Header no breakpoint de 1024 px**: menu aberto cabe sem estourar (`scrollWidth 1024 = clientWidth`); [16](screenshots/interacoes/16-1024-cabecalho.png).
- **Tema escuro** completo; [14](screenshots/interacoes/14-desktop-tema-escuro-home.png) (as áreas vazias nessa captura são a animação "revelar ao rolar", que não dispara numa captura sem rolagem: não é defeito).
- **Fontes consistentes**: só Playfair Display (títulos) e Manrope (texto) em todas as páginas; espaçamentos e cores vêm de tokens.

**Vídeos da seção de projetos:** nenhum projeto tem vídeo cadastrado (`portfolio.conteudo.ts`: nenhum campo `video`), então não há o que medir. O componente está pronto e bem feito (carrega só perto da viewport, `muted` + `playsinline` + `preload="none"` + poster, `youtube-nocookie`; `video-projeto.component.ts:45-77`). Quando houver vídeo: MP4 H.264 + WebM/AV1 de até ~2 MB por 10 s em 720p, poster em WebP e nada de autoplay com som.

**Problemas visuais encontrados:** itens 16, 23, 24, 25, 27, 28, 29 e 36 da tabela. Os demais pontos observados nas capturas:
- Ao trocar de ambiente na vitrine da home, a captura pegou o crossfade no meio (duas fotos sobrepostas, legenda de outro ambiente); medindo com o mouse parado, indicador e item ficam alinhados (`interacoes.json` → `vitrine`), então não é defeito, só a transição que é longa.
- O mapa do Google fica como uma caixa bege vazia até carregar (e com endereço fictício); [390x844/inicio.png](screenshots/390x844/inicio.png), no fim da página.
- No celular, a foto do puxador no palco fica alinhada à esquerda, com sobra à direita; [06](screenshots/interacoes/06-celular-mostruario-puxadores.png).
- Na grade dos depoimentos, só 2 dos 4 cartões têm foto, e as alturas ficam desencontradas; [desktop](screenshots/1440x900/depoimentos.png).

### 3.2 Galeria por resolução

Cada célula abre a captura de página inteira. **As capturas com os problemas marcados em vermelho** estão logo depois da galeria.

| Rota | 360x800 | 390x844 | 414x896 | 768x1024 | 820x1180 | 1024x1366 | 1366x768 | 1440x900 | 1920x1080 |
|---|---|---|---|---|---|---|---|---|---|
| / | [ver](screenshots/360x800/raiz.png) | [ver](screenshots/390x844/raiz.png) | [ver](screenshots/414x896/raiz.png) | [ver](screenshots/768x1024/raiz.png) | [ver](screenshots/820x1180/raiz.png) | [ver](screenshots/1024x1366/raiz.png) | [ver](screenshots/1366x768/raiz.png) | [ver](screenshots/1440x900/raiz.png) | [ver](screenshots/1920x1080/raiz.png) |
| /inicio | [ver](screenshots/360x800/inicio.png) | [ver](screenshots/390x844/inicio.png) | [ver](screenshots/414x896/inicio.png) | [ver](screenshots/768x1024/inicio.png) | [ver](screenshots/820x1180/inicio.png) | [ver](screenshots/1024x1366/inicio.png) | [ver](screenshots/1366x768/inicio.png) | [ver](screenshots/1440x900/inicio.png) | [ver](screenshots/1920x1080/inicio.png) |
| /portfolio | [ver](screenshots/360x800/portfolio.png) | [ver](screenshots/390x844/portfolio.png) | [ver](screenshots/414x896/portfolio.png) | [ver](screenshots/768x1024/portfolio.png) | [ver](screenshots/820x1180/portfolio.png) | [ver](screenshots/1024x1366/portfolio.png) | [ver](screenshots/1366x768/portfolio.png) | [ver](screenshots/1440x900/portfolio.png) | [ver](screenshots/1920x1080/portfolio.png) |
| /portfolio/quarto-casal | [ver](screenshots/360x800/portfolio_quarto-casal.png) | [ver](screenshots/390x844/portfolio_quarto-casal.png) | [ver](screenshots/414x896/portfolio_quarto-casal.png) | [ver](screenshots/768x1024/portfolio_quarto-casal.png) | [ver](screenshots/820x1180/portfolio_quarto-casal.png) | [ver](screenshots/1024x1366/portfolio_quarto-casal.png) | [ver](screenshots/1366x768/portfolio_quarto-casal.png) | [ver](screenshots/1440x900/portfolio_quarto-casal.png) | [ver](screenshots/1920x1080/portfolio_quarto-casal.png) |
| /portfolio/cozinha-gourmet | [ver](screenshots/360x800/portfolio_cozinha-gourmet.png) | [ver](screenshots/390x844/portfolio_cozinha-gourmet.png) | [ver](screenshots/414x896/portfolio_cozinha-gourmet.png) | [ver](screenshots/768x1024/portfolio_cozinha-gourmet.png) | [ver](screenshots/820x1180/portfolio_cozinha-gourmet.png) | [ver](screenshots/1024x1366/portfolio_cozinha-gourmet.png) | [ver](screenshots/1366x768/portfolio_cozinha-gourmet.png) | [ver](screenshots/1440x900/portfolio_cozinha-gourmet.png) | [ver](screenshots/1920x1080/portfolio_cozinha-gourmet.png) |
| /portfolio/closet-aberto | [ver](screenshots/360x800/portfolio_closet-aberto.png) | [ver](screenshots/390x844/portfolio_closet-aberto.png) | [ver](screenshots/414x896/portfolio_closet-aberto.png) | [ver](screenshots/768x1024/portfolio_closet-aberto.png) | [ver](screenshots/820x1180/portfolio_closet-aberto.png) | [ver](screenshots/1024x1366/portfolio_closet-aberto.png) | [ver](screenshots/1366x768/portfolio_closet-aberto.png) | [ver](screenshots/1440x900/portfolio_closet-aberto.png) | [ver](screenshots/1920x1080/portfolio_closet-aberto.png) |
| /portfolio/banheiro-amadeirado | [ver](screenshots/360x800/portfolio_banheiro-amadeirado.png) | [ver](screenshots/390x844/portfolio_banheiro-amadeirado.png) | [ver](screenshots/414x896/portfolio_banheiro-amadeirado.png) | [ver](screenshots/768x1024/portfolio_banheiro-amadeirado.png) | [ver](screenshots/820x1180/portfolio_banheiro-amadeirado.png) | [ver](screenshots/1024x1366/portfolio_banheiro-amadeirado.png) | [ver](screenshots/1366x768/portfolio_banheiro-amadeirado.png) | [ver](screenshots/1440x900/portfolio_banheiro-amadeirado.png) | [ver](screenshots/1920x1080/portfolio_banheiro-amadeirado.png) |
| /portfolio/escritorio-home-office | [ver](screenshots/360x800/portfolio_escritorio-home-office.png) | [ver](screenshots/390x844/portfolio_escritorio-home-office.png) | [ver](screenshots/414x896/portfolio_escritorio-home-office.png) | [ver](screenshots/768x1024/portfolio_escritorio-home-office.png) | [ver](screenshots/820x1180/portfolio_escritorio-home-office.png) | [ver](screenshots/1024x1366/portfolio_escritorio-home-office.png) | [ver](screenshots/1366x768/portfolio_escritorio-home-office.png) | [ver](screenshots/1440x900/portfolio_escritorio-home-office.png) | [ver](screenshots/1920x1080/portfolio_escritorio-home-office.png) |
| /portfolio/cozinha-armario-grafite | [ver](screenshots/360x800/portfolio_cozinha-armario-grafite.png) | [ver](screenshots/390x844/portfolio_cozinha-armario-grafite.png) | [ver](screenshots/414x896/portfolio_cozinha-armario-grafite.png) | [ver](screenshots/768x1024/portfolio_cozinha-armario-grafite.png) | [ver](screenshots/820x1180/portfolio_cozinha-armario-grafite.png) | [ver](screenshots/1024x1366/portfolio_cozinha-armario-grafite.png) | [ver](screenshots/1366x768/portfolio_cozinha-armario-grafite.png) | [ver](screenshots/1440x900/portfolio_cozinha-armario-grafite.png) | [ver](screenshots/1920x1080/portfolio_cozinha-armario-grafite.png) |
| /mostruario | [ver](screenshots/360x800/mostruario.png) | [ver](screenshots/390x844/mostruario.png) | [ver](screenshots/414x896/mostruario.png) | [ver](screenshots/768x1024/mostruario.png) | [ver](screenshots/820x1180/mostruario.png) | [ver](screenshots/1024x1366/mostruario.png) | [ver](screenshots/1366x768/mostruario.png) | [ver](screenshots/1440x900/mostruario.png) | [ver](screenshots/1920x1080/mostruario.png) |
| /sobre | [ver](screenshots/360x800/sobre.png) | [ver](screenshots/390x844/sobre.png) | [ver](screenshots/414x896/sobre.png) | [ver](screenshots/768x1024/sobre.png) | [ver](screenshots/820x1180/sobre.png) | [ver](screenshots/1024x1366/sobre.png) | [ver](screenshots/1366x768/sobre.png) | [ver](screenshots/1440x900/sobre.png) | [ver](screenshots/1920x1080/sobre.png) |
| /orcamento | [ver](screenshots/360x800/orcamento.png) | [ver](screenshots/390x844/orcamento.png) | [ver](screenshots/414x896/orcamento.png) | [ver](screenshots/768x1024/orcamento.png) | [ver](screenshots/820x1180/orcamento.png) | [ver](screenshots/1024x1366/orcamento.png) | [ver](screenshots/1366x768/orcamento.png) | [ver](screenshots/1440x900/orcamento.png) | [ver](screenshots/1920x1080/orcamento.png) |
| /depoimentos | [ver](screenshots/360x800/depoimentos.png) | [ver](screenshots/390x844/depoimentos.png) | [ver](screenshots/414x896/depoimentos.png) | [ver](screenshots/768x1024/depoimentos.png) | [ver](screenshots/820x1180/depoimentos.png) | [ver](screenshots/1024x1366/depoimentos.png) | [ver](screenshots/1366x768/depoimentos.png) | [ver](screenshots/1440x900/depoimentos.png) | [ver](screenshots/1920x1080/depoimentos.png) |
| /faq | [ver](screenshots/360x800/faq.png) | [ver](screenshots/390x844/faq.png) | [ver](screenshots/414x896/faq.png) | [ver](screenshots/768x1024/faq.png) | [ver](screenshots/820x1180/faq.png) | [ver](screenshots/1024x1366/faq.png) | [ver](screenshots/1366x768/faq.png) | [ver](screenshots/1440x900/faq.png) | [ver](screenshots/1920x1080/faq.png) |
| /contato | [ver](screenshots/360x800/contato.png) | [ver](screenshots/390x844/contato.png) | [ver](screenshots/414x896/contato.png) | [ver](screenshots/768x1024/contato.png) | [ver](screenshots/820x1180/contato.png) | [ver](screenshots/1024x1366/contato.png) | [ver](screenshots/1366x768/contato.png) | [ver](screenshots/1440x900/contato.png) | [ver](screenshots/1920x1080/contato.png) |
| /design-system | [ver](screenshots/360x800/design-system.png) | [ver](screenshots/390x844/design-system.png) | [ver](screenshots/414x896/design-system.png) | [ver](screenshots/768x1024/design-system.png) | [ver](screenshots/820x1180/design-system.png) | [ver](screenshots/1024x1366/design-system.png) | [ver](screenshots/1366x768/design-system.png) | [ver](screenshots/1440x900/design-system.png) | [ver](screenshots/1920x1080/design-system.png) |

Observação: nas capturas de página inteira, o cabeçalho fixo aparece só no topo, e blocos com a animação "revelar" podem surgir mais claros. São efeitos da captura, não do site.

**Problemas marcados (caixa vermelha numerada):**

| Captura | O que mostra |
|---|---|
| [A1 celular, home](screenshots/anotadas/A1-celular-home-hero.png) | Hero ampliado e borrado; sem logotipo; botão fixo |
| [A2 celular, orçamento](screenshots/anotadas/A2-celular-orcamento-whatsapp-cobre-texto.png) | Botão do WhatsApp cobrindo o texto |
| [A3 desktop, orçamento](screenshots/anotadas/A3-desktop-orcamento-input-nativo.png) | Upload nativo em inglês; checkbox de 24 px; botão de 36 px |
| [A4 desktop, projeto](screenshots/anotadas/A4-desktop-projeto-sem-cta.png) | Página do projeto sem CTA nem ficha |
| [A5 desktop, depoimentos](screenshots/anotadas/A5-desktop-depoimentos-ficticios.png) | Depoimentos fictícios e inconsistentes; sem H1 |
| [A6 celular, rodapé](screenshots/anotadas/A6-celular-rodape-alvos.png) | Links de 36 px; dados de exemplo |
| [A7 celular, mostruário](screenshots/anotadas/A7-celular-mostruario-aba.png) | Aba de 34 px; amostras desenhadas em CSS |
| [A8 desktop, sobre](screenshots/anotadas/A8-desktop-sobre-foto-banco.png) | Foto de banco como "oficina"; números de exemplo |
| [A9 desktop, contato](screenshots/anotadas/A9-desktop-home-contato-exemplo.png) | Contato e mapa fictícios |
| [A10 celular, upload](screenshots/anotadas/A10-celular-upload-arquivo-falso-aceito.png) | HTML renomeado para .jpg aceito |

### 3.3 O que falta para ter cara de marca premium

1. **Logotipo de verdade** (monograma "WL" desenhado, em SVG) com favicon, ícone do app e imagem de compartilhamento coerentes. Hoje a marca é texto em Playfair dentro de um quadrado.
2. **Fotografia própria e profissional**: hero vertical para o celular, detalhes de acabamento (fitas de borda, dobradiças, gavetas abrindo), a oficina e a equipe reais. A maior parte das fotos atuais vem do Instagram (originais de 720 a 1120 px) e algumas são de banco ou geradas por IA (os "antes" do comparativo). Em marcenaria, a foto é o produto.
3. **Mostruário com fotos reais das chapas** (ou dos catálogos, com autorização) no lugar dos gradientes CSS, e puxadores/ferragens que a marcenaria realmente usa (marcas como Blum, Hettich ou FGV dão credibilidade se forem as usadas: [PREENCHER]).
4. **Prova social real**: avaliações do Google incorporadas, com nome e bairro, número de projetos entregues e o tempo de garantia confirmados.
5. **Página de projeto rica**: 6 a 10 fotos, ficha (ambiente, bairro, padrões de MDF, puxador, prazo), um parágrafo sobre o desafio do cliente e um CTA "Quero um projeto assim".
6. **Microinterações finas**: upload estilizado com arrastar e soltar, checkbox e select personalizados no estilo do site, estado de sucesso com o próximo passo ("vamos te chamar no WhatsApp em até 1 dia útil").
7. **Ritmo e respiro**: o comparativo "antes e depois" no desktop ocupa 380 px no meio de 1376 px úteis ([1440x900/portfolio.png](screenshots/1440x900/portfolio.png)); trazer 2 ou 3 pares lado a lado ou ampliar o palco.
8. **Detalhes de acabamento**: tipografia com algarismos de texto e aspas tipográficas, ícones próprios no lugar de ícones genéricos e uma página 404 com a identidade do site.

---

## 4. Código e organização

### 4.1 Estrutura de pastas (front)

```
src/app/
  core/       api, auth, config, interceptors, layout, services, utils    ← singleton (ok)
  shared/     components (20), directives (4), pipes, enums, models, constants, validators
  features/   inicio, portfolio, mostruario, sobre, orcamento, faq, depoimentos, design-system
  guards/     ir-para-contato.guard.ts                                     ← deveria estar em core/
  @types/     ambiente.d.ts
```

O projeto segue o padrão core/shared/features e está coerente: uma feature por página, carregada sob demanda (8 módulos lazy), conteúdo separado em arquivos `*.conteudo.ts`, utilitários puros testados, tokens SCSS centralizados com testes que proíbem cor/espaço literal (`estrutura-base.spec.ts`, `design-system.spec.ts`). TypeScript está em modo estrito, com `strictTemplates`; não há nenhum `any` no código de produção; todos os `subscribe` ou são do tempo de vida do app (`app-routing.module.ts:42`), ou têm `unsubscribe` (`layout.component.ts:56`), ou completam sozinhos (HTTP do orçamento). O maior componente tem 211 linhas (`carrossel-foco.component.ts`): não há componente gigante.

**O que reorganizar:**
- `guards/` → `core/guards/`; header, footer e WhatsApp flutuante → `core/layout/` (são da casca, não peças reutilizáveis).
- `SharedModule` não deve entrar no `CoreModule` (item 18). Cada feature importa o que usa; com a migração, componentes standalone resolvem isso.
- Os depoimentos existem em dois arquivos com dados divergentes (item 3): uma fonte só, por exemplo `shared/conteudo/depoimentos.ts`.
- Renomear o que sobrou da antiga página de Serviços para "ambientes": `vitrine-servicos`, `ItemServico`, `SERVICOS`, `assets/img/home/servicos/`. Não há rota, link nem componente órfão da página removida; o próprio teste garante que não existe link para `/servicos` (`inicio-home.spec.ts:99-108`). Só os nomes e o README ficaram.

### 4.2 Lógica em template e pequenos desperdícios
- Getters recalculados a cada ciclo de detecção de mudanças: `BlocoContatoComponent.cartoes` monta um array novo (`bloco-contato.component.ts:34`); `OrcamentoPaginaComponent.whatsappHref` remonta a mensagem inteira (`orcamento-pagina.component.ts:107`); `erro()`/`descrito()` são chamados 3 vezes por campo no template. Com OnPush, o custo é baixo; o ideal é derivar uma vez por mudança do formulário (`valueChanges`).
- Header sem OnPush, com `window:scroll` (item 20).
- CSS: padrão BEM consistente, só tokens e 7 `::ng-deep` em 4 arquivos (`mostruario-pagina`, `secao`, `footer`, `bloco-contato`). Nenhum orçamento de estilo por componente estourou (o build passou sem avisos).

### 4.3 Dependências
- **npm outdated**: o Angular inteiro está em 11.2.14 (o atual é 22.3); RxJS 6.6 (atual 7.8); TypeScript 4.0 (atual 7.0); zone.js 0.10; `@types/node` 12; express 4.17.1 (usado só no servidor SSR de teste).
- **Sem uso**: `@angular/animations` (nenhum import). O depcheck também aponta `tslib`, `@nguniversal/builders` e `@stryker-mutator/karma-runner`, mas esses três são falsos positivos (`importHelpers`, `angular.json` e `stryker.conf.json`).
- **Back-end (`pom.xml`)**: Spring Boot 3.5.16, Java 21, ArchUnit 1.4.1, PIT 1.15.8. Versões atuais da linha 3.x, sem dependência sem uso aparente. Não consegui rodar `mvn test` nem `versions:display-dependency-updates`: o download das dependências passou de 8 minutos neste ambiente e foi interrompido. A JVM padrão da máquina é a 11; o projeto exige a 21.

### 4.4 Arquivos duplicados (imagens idênticas byte a byte)
18 pares, sempre o "depois" do comparativo igual à foto do projeto (e o hero igual à cozinha-gourmet). Exemplos:
```
antes-depois/cozinha-1/depois-1600.webp == home/hero/cozinha-planejada-verde-com-ilha-1600.webp == portfolio/cozinha-gourmet/cozinha-planejada-verde-com-ilha-01-1600.webp
antes-depois/closet/depois-1600.webp    == portfolio/closet-aberto/closet-amadeirado-led-01-1600.webp   (156 KB)
antes-depois/banheiro/depois-*.webp     == portfolio/banheiro-amadeirado/gabinete-banheiro-amadeirado-01-*.webp
```

### 4.5 Back-end
- **Camadas**: bem organizado (controller → service → repository, domain com entity/dto/mapper/vo/validator, handler global com `ProblemDetail` que não vaza stack trace, `GlobalExceptionHandler.java:44-49`) e protegido por teste de arquitetura (ArchUnit).
- **Mas não serve ao site**: o domínio é "Tarefa". Não existe endpoint de orçamento, upload, CORS, autenticação nem rate limit; o front nunca chama `apiUrl`; o CI não compila o `back/`. O perfil `prod` exige `DB_URL` e usa `ddl-auto: validate` sem Flyway/Liquibase: com um banco vazio, a aplicação não sobe.
- **Validação de upload**: não existe no back. Recomendação na seção 9 (não manter servidor Java só para um formulário).

---

## 5. Performance (como hospedado)

### 5.1 Lighthouse por rota

Mobile = perfil padrão do Lighthouse 12 (Moto G Power, 4G lento simulado: RTT 150 ms, 1,6 Mbps, CPU 4×). Desktop = perfil desktop padrão. Um navegador novo por execução. INP só existe com dados de campo (Chrome UX Report, depois do lançamento); no laboratório, os indicadores equivalentes são o TBT e o Max Potential FID (210 a 250 ms no mobile).

| Rota | Modo | Perf. | Acess. | Boas práticas | SEO | FCP | LCP | TBT | CLS | Peso | Relatório |
|---|---|---|---|---|---|---|---|---|---|---|---|
| / | mobile | 79 | 96 | 96 | 91 | 2.6 s | 4.1 s | 170 ms | 0 | 920 KB | [html](lighthouse/mobile-raiz.html) |
| / | desktop | 98 | 96 | 96 | 91 | 0.8 s | 1.0 s | 0 ms | 0.056 | 937 KB | [html](lighthouse/desktop-raiz.html) |
| /inicio | mobile | 77 | 96 | 96 | 91 | 2.6 s | 4.8 s | 160 ms | 0 | 930 KB | [html](lighthouse/mobile-inicio.html) |
| /inicio | desktop | 98 | 96 | 96 | 91 | 0.8 s | 1.0 s | 0 ms | 0 | 947 KB | [html](lighthouse/desktop-inicio.html) |
| /portfolio | mobile | 83 | 96 | 96 | 91 | 1.5 s | 4.6 s | 110 ms | 0 | 673 KB | [html](lighthouse/mobile-portfolio.html) |
| /portfolio | desktop | 99 | 96 | 96 | 91 | 0.8 s | 0.9 s | 0 ms | 0 | 483 KB | [html](lighthouse/desktop-portfolio.html) |
| /portfolio/quarto-casal | mobile | 88 | 100 | 96 | 91 | 2.6 s | 3.2 s | 100 ms | 0 | 338 KB | [html](lighthouse/mobile-portfolio_quarto-casal.html) |
| /portfolio/quarto-casal | desktop | 99 | 100 | 96 | 91 | 0.8 s | 0.9 s | 0 ms | 0.001 | 435 KB | [html](lighthouse/desktop-portfolio_quarto-casal.html) |
| /portfolio/cozinha-gourmet | mobile | 87 | 100 | 96 | 91 | 2.6 s | 3.0 s | 200 ms | 0 | 227 KB | [html](lighthouse/mobile-portfolio_cozinha-gourmet.html) |
| /portfolio/cozinha-gourmet | desktop | 99 | 100 | 96 | 91 | 0.8 s | 0.8 s | 0 ms | 0 | 263 KB | [html](lighthouse/desktop-portfolio_cozinha-gourmet.html) |
| /portfolio/closet-aberto | mobile | 87 | 100 | 96 | 91 | 2.6 s | 3.1 s | 180 ms | 0 | 264 KB | [html](lighthouse/mobile-portfolio_closet-aberto.html) |
| /portfolio/closet-aberto | desktop | 99 | 100 | 96 | 91 | 0.8 s | 0.9 s | 0 ms | 0.001 | 336 KB | [html](lighthouse/desktop-portfolio_closet-aberto.html) |
| /portfolio/banheiro-amadeirado | mobile | 88 | 100 | 96 | 91 | 2.6 s | 3.3 s | 90 ms | 0 | 338 KB | [html](lighthouse/mobile-portfolio_banheiro-amadeirado.html) |
| /portfolio/banheiro-amadeirado | desktop | 99 | 100 | 96 | 91 | 0.8 s | 0.9 s | 0 ms | 0 | 427 KB | [html](lighthouse/desktop-portfolio_banheiro-amadeirado.html) |
| /portfolio/escritorio-home-office | mobile | 88 | 100 | 96 | 91 | 2.6 s | 3.0 s | 160 ms | 0 | 226 KB | [html](lighthouse/mobile-portfolio_escritorio-home-office.html) |
| /portfolio/escritorio-home-office | desktop | 99 | 100 | 96 | 91 | 0.8 s | 0.8 s | 0 ms | 0 | 265 KB | [html](lighthouse/desktop-portfolio_escritorio-home-office.html) |
| /portfolio/cozinha-armario-grafite | mobile | 93 | 100 | 96 | 91 | 1.5 s | 2.8 s | 170 ms | 0 | 210 KB | [html](lighthouse/mobile-portfolio_cozinha-armario-grafite.html) |
| /portfolio/cozinha-armario-grafite | desktop | 99 | 100 | 96 | 91 | 0.8 s | 0.8 s | 0 ms | 0 | 236 KB | [html](lighthouse/desktop-portfolio_cozinha-armario-grafite.html) |
| /mostruario | mobile | 91 | 96 | 96 | 90 | 2.6 s | 2.8 s | 40 ms | 0 | 181 KB | [html](lighthouse/mobile-mostruario.html) |
| /mostruario | desktop | 99 | 96 | 96 | 90 | 0.8 s | 0.8 s | 0 ms | 0 | 181 KB | [html](lighthouse/desktop-mostruario.html) |
| /sobre | mobile | 89 | 100 | 96 | 91 | 2.5 s | 2.9 s | 170 ms | 0 | 228 KB | [html](lighthouse/mobile-sobre.html) |
| /sobre | desktop | 98 | 100 | 96 | 91 | 0.9 s | 0.9 s | 0 ms | 0.002 | 245 KB | [html](lighthouse/desktop-sobre.html) |
| /orcamento | mobile | 92 | 100 | 96 | 90 | 2.0 s | 2.7 s | 170 ms | 0 | 181 KB | [html](lighthouse/mobile-orcamento.html) |
| /orcamento | desktop | 99 | 100 | 96 | 90 | 0.8 s | 0.8 s | 0 ms | 0.001 | 181 KB | [html](lighthouse/desktop-orcamento.html) |
| /depoimentos | mobile | 94 | 100 | 96 | 91 | 1.5 s | 2.9 s | 80 ms | 0.034 | 251 KB | [html](lighthouse/mobile-depoimentos.html) |
| /depoimentos | desktop | 98 | 100 | 96 | 91 | 0.8 s | 0.8 s | 0 ms | 0.054 | 205 KB | [html](lighthouse/desktop-depoimentos.html) |
| /faq | mobile | 94 | 100 | 96 | 90 | 1.5 s | 2.7 s | 140 ms | 0 | 173 KB | [html](lighthouse/mobile-faq.html) |
| /faq | desktop | 100 | 100 | 96 | 90 | 0.5 s | 0.8 s | 0 ms | 0.001 | 173 KB | [html](lighthouse/desktop-faq.html) |
| /contato | mobile | n/d¹ | 96 | 96 | 91 | 2.6 s | n/d¹ | n/d | 0 | 1425 KB | [html](lighthouse/mobile-contato.html) |
| /contato | desktop | 97 | 96 | 96 | 91 | 0.8 s | 1.0 s | 0 ms | 0 | 1480 KB | [html](lighthouse/desktop-contato.html) |

¹ `/contato` redireciona no navegador para `/inicio#contato` e rola até a âncora: o Lighthouse não consegue fechar o LCP (`NO_LCP`). Os números úteis são os da home.

**Leitura:** desktop está ótimo (97 a 100). No mobile, as páginas com mais imagens (home 77/79, portfólio 83) perdem no LCP (4,1 a 4,8 s), e todas perdem cerca de 1 s no FCP por causa da fonte externa. Acessibilidade 96 a 100 (o que falta são os itens 21 e 25), Boas práticas 96 (só o 404 do favicon) e SEO 90/91 (só a meta description; o Lighthouse não avalia título repetido, sitemap, JSON-LD nem OG, então esse 91 é otimista).

### 5.2 Bundle
| Arquivo | Bruto | Brotli (servido) |
|---|---|---|
| main | 379 KB | 88 KB |
| polyfills | 36 KB | ~11 KB |
| runtime + styles.css | 9 KB | ~4 KB |
| **Inicial** | **424 KB** | **~105 KB** |
| Lazy (portfólio, home, orçamento, mostruário, sobre, depoimentos, FAQ, design system) | 1,7 a 26 KB cada | — |
| img-comparison-slider (import dinâmico, só no navegador) | 11 KB | — |

Todas as rotas são lazy ✔. O main está inchado pelo SharedModule eager (item 18). Os budgets (`angular.json:48,76`: aviso em 1 MB e erro em 2 MB) não protegem nada; sugestão: 500 KB/800 KB no inicial.

### 5.3 Imagens, vídeos e fontes
- **Formato**: 100% WebP (qualidade 80) em 480/960/1600 px com `srcset` ✔. Não há AVIF (~20 a 30% menor). As versões "1600" são ampliações de originais com 720 a 1120 px (`CREDITOS.md`): pesam mais sem ganhar definição.
- **Tamanhos responsivos**: os `sizes` estão errados no mural (item 15) e no hero do celular (pede 100vw para uma área que, com `cover`, precisa de mais de 100vw). No desktop, as fotos do mural chegam com 2,2× a 2,9× a largura exibida (`dados-visuais.json`).
- **Lazy loading**: correto abaixo da dobra; errado no LCP do portfólio e dos depoimentos (item 17). O hero não tem `fetchpriority="high"`.
- **Peso por página** (transferido, depois de rolar a página inteira; ver tabela 3.1 e `dados-visuais.json`): home 446 KB no celular a DPR 1 e 948 KB no desktop; portfólio 330 KB / 417 KB; projeto 127 a 359 KB; demais páginas 110 a 180 KB.
- **Vídeos**: nenhum publicado (ver 3.1).
- **Fontes**: Google Fonts por `<link>` bloqueante (`index.html:23-25`), com `display=swap` ✔ e preconnect ✔, mas sem preload nem auto-hospedagem: 5 arquivos (~64 KB, de terceiro), e a CSS do Google é baixada antes de qualquer pintura (925 ms no perfil mobile). Pesos realmente usados na home: Manrope 400 e 600 e Playfair 500.
- **Cache e compressão**: no servidor de teste, configurei o que a hospedagem deve fazer (brotli; `immutable` de 1 ano nos JS/CSS com hash; `no-cache` no HTML). As imagens não têm hash no nome, então o cache delas precisa ser mais curto (7 dias) ou os nomes precisam ganhar versão. O Lighthouse sinaliza isso em `uses-long-cache-ttl`.

### 5.4 O que mais pesa e o ganho esperado de cada correção (mobile)

| Ordem | Correção | O que muda | Ganho esperado (estimativa do Lighthouse e da medição) |
|---|---|---|---|
| 1 | Auto-hospedar e pré-carregar as fontes (item 14) | Tira ~925 ms de bloqueio de terceiro | FCP de ~2,6 s → ~1,5 s; LCP da home (H1) de 4,8 s → ~3 s; +8 a 12 pontos na home |
| 2 | Corrigir `sizes` + AVIF + não servir ampliações (itens 15 e 16) | −371 a −539 KB na home, −240 a −391 KB no portfólio | LCP do portfólio −0,8 a −1,2 s; home e portfólio acima de 90 |
| 3 | LCP sem `lazy` e com `fetchpriority` (item 17) | Imagem principal descoberta no HTML e pedida primeiro | LCP do portfólio e dos depoimentos −0,5 a −1 s |
| 4 | SharedModule fora do bundle inicial (item 18) | −30 a −60 KB de JS no main | TBT −30 a −60 ms; parse mais rápido em celular fraco |
| 5 | Header OnPush/scroll passivo (item 20) | Menos trabalho por rolagem | INP de campo melhor em celulares fracos |
| 6 | Remover duplicatas (item 19) | A foto do hero vira cache para o portfólio | −85 a −160 KB em quem navega por home → projeto |
| 7 | Migrar o Angular (item 11) | Hidratação, esbuild, NgOptimizedImage, sem polyfills antigos | −15 a −25% de JS; LCP e TBT menores; manutenção |

---

## 6. Segurança

| Verificação | Resultado | Evidência |
|---|---|---|
| Segredos no código e no histórico | **Nenhum encontrado** (gitleaks em 13 commits, ~1,97 MB; grep por senha/token/chaves/IPs). `.env` ignorado; `.env.example` sem valores | saída do gitleaks: "no leaks found" |
| URLs internas | Só `localhost:8080` (dev) e `api.homologacao...`/`api....com.br` em `environment*.ts`, que não estão em uso. O README do back cita a estrutura da esteira interna (`repo-volumes/<projeto>/estrutura/back/`) | `back/README.md`, `front/src/environments/` |
| Dados pessoais | E-mail pessoal do autor em todos os commits (item 35) | `git log` |
| npm audit | 116 (9 críticas, 50 altas, 43 moderadas, 14 baixas); em produção, 22 (2 críticas, 13 altas). Exposição real baixa: o site sai estático (sem SSR/Express em produção) e não renderiza HTML de terceiros | [npm-audit.json](npm-audit.json) |
| Back-end | Spring Boot 3.5.16 atual; sem Spring Security, sem CORS, `POST /api/tarefas` aberto se fosse publicado. Varredura OWASP Dependency-Check não executada (precisa baixar a base NVD) | `pom.xml`, `WebConfiguration.java` |
| Upload | Validação só no cliente: tipo (pelo MIME do navegador, derivado da extensão), até 5 MB, até 6 fotos. Nome exibido escapado ✔. Destino: serviço terceiro (Formspree/Web3Forms), ainda não configurado. Não há servidor próprio, então não há arquivo salvo nem público no projeto | `orcamento.utils.ts:22-37`, [A10](screenshots/anotadas/A10-celular-upload-arquivo-falso-aceito.png) |
| Formulário | Validação só no front; sem honeypot, captcha nem rate limit; o consentimento existe ✔; não há política de privacidade (item 13) | `orcamento-pagina.component.ts:46-54` |
| CORS | Não se aplica ao site estático; no back, não configurado | — |
| Headers na hospedagem | `vercel.json` não define nenhum header. A Vercel já envia HSTS (`max-age=63072000; includeSubDomains; preload`, visto na resposta 404) | `front/vercel.json` |
| HTTPS e cookies | HTTPS automático na Vercel/Cloudflare. O site não grava cookies (só `localStorage` do tema). O iframe do Google Maps grava cookies de terceiros; o YouTube usa `youtube-nocookie` ✔ | `theme.service.ts`, `mapa-sob-demanda.component.ts`, `video-projeto.component.ts:37` |
| `innerHTML` | Nenhum uso | `grep` |
| `bypassSecurityTrust*` | 3 usos, todos com valor controlado: URL do Maps com `encodeURIComponent` (`mapa-sob-demanda.component.ts:52`), YouTube com id codificado em domínio fixo (`video-projeto.component.ts:38`), `blob:` criado pelo próprio `URL.createObjectURL` (`orcamento-pagina.component.ts:117`). Sem risco hoje; manter os valores fora do alcance do usuário | — |
| Links externos | Todos os `target="_blank"` têm `rel="noopener noreferrer"` ✔ | templates |
| Subdomínio | `wl-moveis-sob-medida.vercel.app` livre (item 10) | resposta HTTP |

---

## 7. SEO

### 7.1 Situação por item
| Item | Situação | Evidência |
|---|---|---|
| Title único por rota | ❌ todos "WL Móveis sob Medida" | `index.html:5`; dist |
| Meta description | ❌ nenhuma | Lighthouse 30/30 |
| Canonical | ❌ | dist |
| `lang` | ✔ `pt-BR` | `index.html:2` |
| Um H1 por página | ✔ em 13 páginas; ❌ FAQ e Depoimentos sem H1 | `grep -c '<h1'` no dist; axe |
| Alt das imagens | ✔ descritivo em todas | `fotos.constant.ts` |
| URLs amigáveis | ✔ (`/portfolio/closet-aberto`); atenção para `?ambiente=escrit%C3%B3rio` (acento na URL) e `/inicio` no lugar de `/` | HTML da home |
| Open Graph / Twitter | ⚠ só `og:type`, `og:locale`, `og:title` fixo, `og:image` 1200×630 (tamanho certo, domínio fora do ar) e `twitter:card`; sem `og:description`, `og:url`, `og:site_name` nem imagem por projeto | `index.html:15-22` |
| JSON-LD | ❌ | dist |
| robots.txt / sitemap.xml | ❌ nenhum | `find` |
| Favicon / manifest / apple-touch-icon / theme-color | ❌ nenhum (404 no console) | Lighthouse |
| Links internos | ⚠ FAQ e Depoimentos órfãs | item 21 |

### 7.2 SPA x indexação: precisa de SSR?
**Não precisa de SSR, e o pré-render já existe.** O projeto já gera HTML estático completo de 14 rotas no build (`npm run prerender`, `routes.txt`), com conteúdo, links e imagens no HTML ([18](screenshots/interacoes/18-inicio-sem-javascript.png): `/inicio` sem JavaScript mostra a página inteira). Para um site de catálogo que muda pouco, isso é o ideal (rápido, barato, sem servidor). O que falta é pouco:
1. Título, description, canonical e OG **por rota**, definidos nos componentes: o prerender grava no HTML. Esforço **M** (meio dia).
2. Pré-renderizar a raiz `/` (hoje vazia) e decidir uma URL canônica para a home. Esforço **P**.
3. `guessRoutes: false` exige lembrar de pôr cada projeto novo no `routes.txt`; gerar essa lista a partir de `PROJETOS` num script de build (junto com o `sitemap.xml`). Esforço **P**.

Com a migração para Angular 19+, o `@angular/ssr` faz o prerender com `getPrerenderParams` (lista as rotas sozinho) e hidratação. Não é preciso SSR em tempo de requisição.

### 7.3 JSON-LD sugerido (validado como JSON; trocar os [PREENCHER] e colar no `<head>`)

```json
{
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": "https://[PREENCHER-dominio]/#empresa",
  "name": "WL Móveis sob Medida",
  "description": "Marcenaria de móveis planejados sob medida em MDF: cozinhas, quartos, banheiros, closets e home office, do projeto à instalação.",
  "url": "https://[PREENCHER-dominio]/",
  "logo": "https://[PREENCHER-dominio]/assets/img/compartilhado/logo.png",
  "image": "https://[PREENCHER-dominio]/assets/img/compartilhado/og-image.jpg",
  "telephone": "+55-[PREENCHER]",
  "email": "[PREENCHER]",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[PREENCHER]",
    "addressLocality": "[PREENCHER]",
    "addressRegion": "[PREENCHER-UF]",
    "postalCode": "[PREENCHER]",
    "addressCountry": "BR"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 0, "longitude": 0 },
  "areaServed": [
    { "@type": "City", "name": "[PREENCHER]" },
    { "@type": "City", "name": "[PREENCHER]" }
  ],
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], "opens": "08:00", "closes": "18:00" },
    { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "08:00", "closes": "12:00" }
  ],
  "sameAs": ["https://www.instagram.com/[PREENCHER]"],
  "knowsAbout": ["móveis planejados", "móveis sob medida", "marcenaria em MDF", "cozinha planejada", "guarda-roupa planejado", "closet planejado"]
}
```
Os horários acima são os de `site.config.ts:12`, marcados como exemplo no código: confirme-os. Substitua `geo` pelas coordenadas reais (ou remova). Depois de publicar, valide no [Teste de pesquisa aprimorada](https://search.google.com/test/rich-results) e no [validador do schema.org](https://validator.schema.org/). Nas páginas de projeto, dá para acrescentar `BreadcrumbList`; no FAQ, `FAQPage` não gera mais resultado enriquecido para sites comerciais, mas ajuda os assistentes de IA a entender o conteúdo.


---

## 8. Checklist de distribuição no Google e nos buscadores (fora do código)

**Antes de tudo: o nome, o endereço e o telefone (NAP) precisam ser idênticos** em todos os lugares: site, Perfil da Empresa, Instagram, WhatsApp Business, Facebook e diretórios. Defina uma grafia ("WL Móveis sob Medida"), um telefone no formato `(DD) 9XXXX-XXXX` e um endereço completo com CEP, e copie-os sempre iguais.

**Semana 0: preparar**
- [ ] Registrar o domínio próprio (`.com.br` no registro.br, ~R$ 40/ano). Ex.: `wlmoveissobmedida.com.br`.
- [ ] Criar e-mail no domínio (Google Workspace ~R$ 30/mês ou Zoho Mail grátis) para usar em todos os cadastros.
- [ ] Publicar o site com os itens críticos corrigidos (plano de ação, fase 1) e o domínio apontado.

**Google Search Console**
- [ ] Acessar search.google.com/search-console → "Adicionar propriedade" → tipo **Domínio** → copiar o registro TXT → criar no DNS (registro.br ou Cloudflare) → "Verificar".
- [ ] Em "Sitemaps", enviar `https://seudominio/sitemap.xml`.
- [ ] Em "Inspeção de URL", inspecionar a home e pedir indexação; repetir para /portfolio, /mostruario, /orcamento e cada projeto.
- [ ] Depois de 2 a 4 semanas, conferir "Páginas" (nenhuma "Duplicada sem canonical"; `/contato` como redirecionamento) e "Principais métricas da Web".
- [ ] Ligar os alertas por e-mail.

**Bing Webmaster Tools** (também alimenta o ChatGPT Search, o DuckDuckGo e o Copilot)
- [ ] bing.com/webmasters → "Importar do Google Search Console" (verifica e importa o sitemap de uma vez).
- [ ] Ativar o IndexNow, se a hospedagem oferecer (a Cloudflare tem com um clique).

**Perfil da Empresa no Google (antigo Google Meu Negócio)**: é o que mais traz cliente local
- [ ] business.google.com → criar o perfil com o nome exato, sem palavras-chave extras (enfiar "móveis planejados" no nome viola as regras e pode suspender o perfil).
- [ ] Categoria principal: **"Marceneiro"** (ou "Fabricante de móveis sob medida", se aparecer); secundárias: "Loja de móveis planejados", "Empresa de projetos de cozinha", "Loja de armários de cozinha".
- [ ] Se não há atendimento ao público na oficina, marcar como **empresa de serviço com área de atendimento**, esconder o endereço e listar cidades e bairros atendidos ([PREENCHER]).
- [ ] Verificar (vídeo ou carta, conforme o Google pedir).
- [ ] Preencher horário, telefone, WhatsApp, site (com UTM: `?utm_source=google&utm_medium=gbp`), link de orçamento e descrição de 750 caracteres com os serviços.
- [ ] Cadastrar "Serviços": cozinha planejada, guarda-roupa planejado, closet, banheiro, home office e painel de TV, todos em MDF.
- [ ] Subir **no mínimo 20 fotos reais** (fachada/oficina, equipe, projetos entregues, detalhes) e 1 vídeo curto; depois, 2 a 4 fotos novas por mês.
- [ ] Pedir avaliação a todo cliente entregue (link curto do perfil, mandado pelo WhatsApp) e responder todas as avaliações.
- [ ] Publicar uma "Novidade" por semana ou quinzena (projeto entregue, padrão de MDF novo).
- [ ] Substituir os depoimentos fictícios do site pelas avaliações reais do Google.

**Consistência e citações locais**
- [ ] Apple Business Connect (Mapas da Apple), Bing Places (importa do Google), Waze (local), Facebook com o mesmo NAP.
- [ ] Instagram: link do site na bio, botão de contato com o mesmo telefone e endereço; destaques por ambiente.
- [ ] WhatsApp Business: catálogo com os ambientes, mensagem de saudação, horário e o link do site.
- [ ] Diretórios relevantes: Habitissimo, GetNinjas, Houzz, Guiamais, Apontador e associação comercial da cidade. Mesmo NAP em todos.
- [ ] Parcerias com arquitetos, designers de interiores e lojas de pedras/vidros da região, com links para o site.

**Palavras-chave locais** (combinar cada uma com cidade e bairros reais: [PREENCHER])
- Principais: "móveis planejados em [cidade]", "móveis sob medida [cidade]", "marcenaria em [cidade]", "marcenaria MDF [cidade]".
- Por ambiente: "cozinha planejada [cidade]", "guarda-roupa planejado [cidade]", "closet planejado", "armário de banheiro sob medida", "painel de TV planejado", "home office planejado".
- Intenção de compra: "orçamento móveis planejados", "marceneiro perto de mim", "quanto custa cozinha planejada", "móveis planejados com projeto 3D".
- Material: "MDF Duratex/Guararapes/Arauco [padrão]", "MDF freijó", "MDF ripado", "diferença entre MDF e MDP".

**O que colocar no site para ranquear na região**
- [ ] Título e H1 da home com serviço + cidade (ex.: "Móveis planejados sob medida em MDF em [cidade]").
- [ ] Uma **página por ambiente** (`/cozinha-planejada`, `/guarda-roupa-planejado`, `/closet`...) com texto próprio (300 a 600 palavras), fotos reais, faixa de preço ou fatores de custo e CTA. Hoje os ambientes só existem como filtro (`?ambiente=`), que o Google não trata como página.
- [ ] Página "Área de atendimento" com as cidades e bairros, e o JSON-LD `areaServed`.
- [ ] Projetos com cidade/bairro no texto ("Cozinha planejada em verde-claro, Bairro X, Cidade Y") e no `alt`.
- [ ] FAQ com respostas reais (prazo médio, garantia, formas de pagamento, MDF x MDP, se faz medição grátis).
- [ ] Blog/guia leve (1 por mês): "Como escolher o padrão de MDF", "Quanto custa uma cozinha planejada em [cidade]".
- [ ] Mapa e NAP no rodapé de todas as páginas (já existe a estrutura; falta o dado real).
- [ ] Links para o Perfil da Empresa e para o Instagram.

---

## 9. Hospedagem

### 9.1 O que o projeto precisa
O site é **100% estático** depois do prerender (HTML + JS + imagens, ~6 MB). O único ponto dinâmico é o envio do orçamento. O back-end Java não é usado. Então não há motivo para pagar servidor: o melhor custo-benefício é uma hospedagem estática com CDN e um serviço de formulário (ou uma função serverless).

### 9.2 Opções
| Opção | Prós | Contras | Custo aproximado* |
|---|---|---|---|
| **Cloudflare Pages** + Web3Forms/Formspree (recomendada) | Grátis com **uso comercial permitido**, banda ilimitada, CDN com ponto no Brasil, brotli automático, arquivo `_headers` e `_redirects`, Turnstile (captcha grátis), Pages Functions para um endpoint próprio, DNS e domínio no mesmo painel | Precisa adaptar o deploy do CI (troca `vercel deploy` por `wrangler pages deploy`) | R$ 0 + domínio (~R$ 40/ano); formulário com upload: plano pago do serviço (~US$ 8 a 10/mês) ou uma Function grátis que envia e-mail com anexo (Resend, 3.000 e-mails/mês grátis) |
| **Vercel** (já configurada no CI) | Zero mudança, `vercel.json` já existe, HSTS e brotli automáticos | **O plano Hobby (grátis) proíbe uso comercial**: para a empresa, é o Pro | US$ 20/mês (~R$ 110) + domínio |
| Netlify | Grátis com uso comercial, `_headers`, formulário nativo (Netlify Forms: 100 envios/mês grátis, com upload) | Banda e minutos de build limitados no plano grátis | R$ 0 a US$ 19/mês |
| Hospedagem compartilhada (Hostinger, Locaweb) com Apache | Barata, suporte em português, e-mail incluso | Sem CDN de verdade, configuração manual (`.htaccess`), deploy por FTP | R$ 15 a 40/mês |
| VPS (para manter o back Java) | Controle total | Manutenção, segurança e backup por sua conta; o Java exige ~1 GB de RAM; sem necessidade hoje | R$ 30 a 60/mês |

\* Valores de referência de dezembro de 2026; conferir antes de contratar.

### 9.3 O que configurar no servidor
- **Rewrites/redirects**: `/` servindo a home pré-renderizada (ou 301 `/` → `/inicio`); 301 `/contato` → `/inicio#contato`; `/inicio` canônica (ou o inverso, com 301 de `/inicio` → `/`); 404 de verdade para rotas desconhecidas (hoje viram `200` com a home). Como as rotas são pré-renderizadas, **não use** o rewrite "tudo para index.html": ele esconderia os 404.
- **Compressão**: brotli + gzip para HTML, JS, CSS, SVG, JSON e TXT (imagens WebP/AVIF já vêm comprimidas).
- **Cache**: JS/CSS com hash: `public, max-age=31536000, immutable`; HTML: `no-cache`; imagens em `/assets/`: `max-age=604800` (ou 1 ano, se os nomes ganharem versão); `llms.txt`, `robots.txt` e `sitemap.xml`: `max-age=3600`.
- **Headers de segurança** (CSP compatível com o que o site carrega hoje: tema inline, estilos do Angular, Google Fonts, Maps, YouTube e o endpoint do formulário). Para a Vercel, dentro de `vercel.json`:

```json
{
  "outputDirectory": "dist/wl-moveis-sob-medida-front/browser",
  "cleanUrls": true,
  "redirects": [{ "source": "/contato", "destination": "/inicio#contato", "permanent": true }],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Strict-Transport-Security", "value": "max-age=63072000; includeSubDomains; preload" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=(), payment=()" },
        { "key": "Content-Security-Policy", "value": "default-src 'self'; script-src 'self' 'sha256-[HASH-DO-SCRIPT-DO-TEMA]'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https:; frame-src https://www.google.com https://www.youtube-nocookie.com; connect-src 'self' https://api.web3forms.com https://formspree.io; form-action 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; upgrade-insecure-requests" }
      ]
    },
    { "source": "/(.*)\\.([0-9a-f]{20})\\.(js|css)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] },
    { "source": "/assets/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=604800" }] }
  ]
}
```
No Cloudflare Pages ou no Netlify, os mesmos valores vão no arquivo `_headers` (`/*` + linhas `Chave: valor`) e os redirects no `_redirects`. Para o hash do script inline do tema (`index.html:9-14`), use o valor que o Chrome mostra no console ao bloquear o script (ou mova o script para um arquivo e use só `'self'`). Teste a CSP primeiro como `Content-Security-Policy-Report-Only`. Depois de publicar, confira em securityheaders.com e no Lighthouse.
- **HTTPS**: forçar redirecionamento de `http` → `https` e de `www` → domínio principal (ou o contrário), com um só domínio canônico.

---

## 10. llms.txt

Criado em `front/src/llms.txt`, no formato do llmstxt.org (H1 com o nome, resumo em citação, seções H2 com listas e links). Conteúdo: o que a empresa faz (móveis sob medida **só em MDF**), tipos de móveis por ambiente, como trabalham (medição, projeto 3D, fabricação, instalação), mostruário de MDF (famílias, fabricantes e padrões), puxadores e ferragens, como pedir orçamento (formulário e WhatsApp, com os limites de fotos), contato, páginas principais e os 6 projetos. Tudo foi tirado do site. Onde o site só tem dado de exemplo ou não tem dado (telefone, WhatsApp, e-mail, Instagram, endereço, horário, área de atendimento, números da empresa e marcas de ferragens), ficou `[PREENCHER]`. Não incluí os depoimentos (fictícios) nem a garantia de "5 anos" (exemplo).

Para sair na **raiz** do site, foi preciso uma linha no `angular.json` (o projeto só copiava `src/assets`, que sai em `/assets/`):
```json
"assets": ["src/assets", { "glob": "llms.txt", "input": "src", "output": "/" }],
```
**Confirmado no build**: `npm run prerender` → `dist/wl-moveis-sob-medida-front/browser/llms.txt` (6.278 bytes) servido em `http://localhost:8090/llms.txt` com `200 text/plain; charset=utf-8`. O `npx prettier --check .` do CI continua passando. Os links do arquivo usam `https://wl-moveis-sob-medida.vercel.app` (o `urlSite` do projeto): troque todos pelo domínio definitivo quando houver. O mesmo glob serve para `robots.txt`, `sitemap.xml` e favicon.

Essas duas mudanças (o `llms.txt` novo e a linha no `angular.json`) são as únicas alterações no projeto; nada foi commitado.

---

## 11. Plano de ação, em ordem

**Fase 1: obrigatório antes de publicar (1 a 2 dias)**
1. Garantir o endereço: criar o projeto `wl-moveis-sob-medida` na Vercel (ou definir o domínio próprio) para ninguém registrar o subdomínio (item 10). **P**
2. Dados reais em `site.config.ts` (telefone, WhatsApp, e-mail, endereço, Instagram, horário, números) (itens 2 e 4). **P**
3. Formulário funcionando: endpoint (Web3Forms/Formspree ou Function), teste real de ponta a ponta com fotos, honeypot + Turnstile (itens 1 e 13). **P/M**
4. Tirar o conteúdo fictício: depoimentos, foto de banco da "oficina", números de exemplo; esconder a página Depoimentos até haver avaliações reais (itens 3 e 4). **P**
5. Política de privacidade (LGPD), com link no formulário e no rodapé (item 13). **P**
6. SEO mínimo: título, description, canonical e OG por rota; home pré-renderizada em `/`; H1 no FAQ; `robots.txt`, `sitemap.xml`, favicon/apple-touch-icon/manifest; JSON-LD com dados reais (itens 5 a 9 e 21). **M**
7. Hospedagem com headers, redirects (`/contato`), 404 real e cache (itens 12 e 22; seção 9.3). **P**
8. Domínio próprio + Search Console + sitemap + Bing (seção 8). **P**

**Fase 2: primeiras 2 semanas no ar (qualidade e conversão)**
9. Fontes auto-hospedadas com preload (item 14); `sizes` corretos, AVIF e fim das ampliações; LCP sem lazy (itens 15 a 17). Meta: mobile ≥ 90 em todas as rotas.
10. Hero próprio para o celular e fotos reais em alta (item 16); upload estilizado (28); botão do WhatsApp sem cobrir texto (27); alvos ≥ 44 px (24); focus trap no menu e skip link (23 e 26); ARIA dos carrosséis (25).
11. CTA e ficha técnica nas páginas de projeto (29); links para FAQ no rodapé (21).
12. Perfil da Empresa no Google completo, com 20+ fotos, e início dos pedidos de avaliação (seção 8).

**Fase 3: primeiro mês (base técnica)**
13. Limpeza: código morto, imagens duplicadas, README, budgets, `/design-system` fora da produção, SharedModule fora do bundle inicial, header OnPush (itens 18 a 20, 31, 33 e 34).
14. Decidir o back-end: remover/arquivar `back/` (recomendado) ou transformá-lo no endpoint de orçamento com validação real de upload (itens 30 e 32).
15. Migrar Angular 11 → 19/20 e Node 16 → 22 LTS, com `@angular/ssr` (prerender), `NgOptimizedImage` e componentes standalone (item 11). **G**

**Fase 4: contínuo (ranqueamento local)**
16. Páginas por ambiente e por área de atendimento; um projeto novo por mês com fotos reais e bairro; um artigo por mês; fotos e novidades no Perfil da Empresa; responder avaliações; acompanhar o Search Console mensalmente.
17. Identidade premium: logotipo, fotografia profissional e mostruário com fotos reais (item 36; seção 3.3).

---

## 12. Arquivos desta auditoria

| Caminho | Conteúdo |
|---|---|
| `auditoria/RELATORIO.md` | Este relatório |
| `auditoria/screenshots/<resolução>/<rota>.png` | 144 capturas de página inteira (16 rotas × 9 resoluções) |
| `auditoria/screenshots/anotadas/` | 10 capturas com os problemas marcados |
| `auditoria/screenshots/interacoes/` | 18 capturas de interação (menu, carrosséis, formulário, upload, teclado, tema escuro, sem JavaScript) + `interacoes.json` |
| `auditoria/lighthouse/` | 30 relatórios (HTML e JSON, mobile e desktop por rota) + `resumo.json` |
| `auditoria/dados-visuais.json` | Medições por rota e resolução (scroll, alvos, imagens, bytes, fontes, H1, axe) |
| `auditoria/npm-audit.json` | Saída completa do `npm audit` |
| `auditoria/rodada-mobile/capturas/<largura>/<rota>.jpg` | Capturas da rodada mobile (seção 13), em 360, 390, 414 e 768 px |

A pasta `auditoria/` tem ~155 MB (capturas e relatórios do Lighthouse). Se não for para o repositório público, coloque `auditoria/` no `.gitignore`.

---

## 13. Rodada mobile

Data: 16/12/2026. Ponto de partida: a `dev` antes do PR #22. Ponto de chegada: a `dev` depois do PR #25 (`6252d7b`). Medição igual à da seção 5: build de produção com prerender, servido com brotli/gzip e cache, e Lighthouse 12 com o throttling padrão (mobile: Moto G Power, 4G lento, CPU 4×; desktop: preset desktop). Cada número é a mediana de 3 execuções por rota e modo.

Ficou de fora, porque já tem issue: formulário de orçamento, dados de contato, depoimentos e fotos fictícios, back-end, upgrade do Angular/Node e domínio.

### 13.1 PRs

| PR | O que mudou |
|---|---|
| [#22 feature/seo](https://github.com/devEduOliveira/wl-moveis-sob-medida/pull/22) | Title, description, canonical, Open Graph e Twitter Card por rota, já no HTML pré-renderizado. JSON-LD `LocalBusiness` + `HomeAndConstructionBusiness`. `robots.txt`, `sitemap.xml`, `site.webmanifest` e `llms.txt` gerados no build a partir de uma URL base só. Favicons. A raiz `/` passa a ser a home pré-renderizada, `/inicio` e `/contato` redirecionam com canonical para `/`, e há uma página 404 de verdade. Um H1 por página. |
| [#23 feature/mobile-performance](https://github.com/devEduOliveira/wl-moveis-sob-medida/pull/23) | Fontes no próprio domínio com preload. CSS crítico inline. Imagens em AVIF e WebP com `srcset` (480 a 1600 px) e recorte retrato para o hero no celular. Vídeo só toca sozinho no desktop. Bootstrap depois do primeiro paint. Budgets de bundle. |
| [#24 feature/mobile-ux](https://github.com/devEduOliveira/wl-moveis-sob-medida/pull/24) | Alvos de toque de 44 px. Menu com Esc, foco preso e `inert` no fundo. Link "pular para o conteúdo". Botão do WhatsApp que não cobre controles e some enquanto se digita. Carrosséis com listeners passivos e `overscroll-behavior`. Hero com `100svh`. |
| [#25 feature/codigo-limpeza](https://github.com/devEduOliveira/wl-moveis-sob-medida/pull/25) | Sai o código morto do template (auth, pipe, enum, diretiva, interceptors). Sai `@angular/animations`. Saem 48 imagens duplicadas (1,6 MB). Os restos de "Serviços" ganham o nome de ambientes. `CUSTOM_ELEMENTS_SCHEMA` fica só no comparador. Altura do cabeçalho numa constante só. |

### 13.2 Lighthouse mobile por rota (antes → depois)

Metas: Performance ≥ 90, LCP < 2,5 s, CLS < 0,1, Acessibilidade, Boas práticas e SEO ≥ 95. `/404` e `/contato` ficam de fora: a primeira não é indexada, e a segunda redireciona para a home.

| Rota | Modo | Perf. | Acess. | Boas práticas | SEO | FCP | LCP | TBT | CLS | Peso |
|---|---|---|---|---|---|---|---|---|---|---|
| / | mobile | 89 → **94** | 96 → **100** | 96 → **100** | 91 → **100** | 2,4 s → **0,6 s** | 3,2 s → **3,0 s** | 104 ms → **36 ms** | 0,046 → **0,000** | 915 KB → **602 KB** |
| /inicio | mobile | 81 → **94** | 96 → **100** | 96 → **100** | 91 → **100** | 1,5 s → **0,6 s** | 4,8 s → **3,0 s** | 108 ms → **65 ms** | 0,000 | 927 KB → **602 KB** |
| /portfolio | mobile | 83 → **99** | 96 → **100** | 96 → **100** | 91 → **100** | 1,5 s → **0,6 s** | 4,5 s → **2,3 s** | 83 ms → **35 ms** | 0,000 | 671 KB → **485 KB** |
| /portfolio/quarto-casal | mobile | 90 → **99** | 100 | 96 → **100** | 91 → **100** | 2,4 s → **0,6 s** | 3,2 s → **2,2 s** | 74 ms → **23 ms** | 0,000 | 336 KB → **261 KB** |
| /portfolio/cozinha-gourmet | mobile | 98 → **99** | 100 | 96 → **100** | 91 → **100** | 1,5 s → **0,6 s** | 2,2 s | 49 ms → **3 ms** | 0,000 | 226 KB → **213 KB** |
| /portfolio/closet-aberto | mobile | 89 → **98** | 100 | 96 → **100** | 91 → **100** | 2,4 s → **0,6 s** | 3,1 s → **2,3 s** | 144 ms → **19 ms** | 0,000 | 263 KB → **224 KB** |
| /portfolio/banheiro-amadeirado | mobile | 89 → **98** | 100 | 96 → **100** | 91 → **100** | 2,6 s → **0,6 s** | 3,3 s → **2,3 s** | 79 ms → **21 ms** | 0,000 | 337 KB → **259 KB** |
| /portfolio/escritorio-home-office | mobile | 91 → **99** | 100 | 96 → **100** | 91 → **100** | 2,6 s → **0,6 s** | 2,9 s → **2,0 s** | 51 ms → **21 ms** | 0,000 | 225 KB → **208 KB** |
| /portfolio/cozinha-armario-grafite | mobile | 92 → **99** | 100 | 96 → **100** | 91 → **100** | 2,6 s → **0,6 s** | 2,8 s → **2,0 s** | 0 ms → **11 ms** | 0,000 | 209 KB → **203 KB** |
| /mostruario | mobile | 93 → **100** | 96 → **100** | 96 → **100** | 90 → **100** | 2,4 s → **0,6 s** | 2,7 s → **1,4 s** | 12 ms → **16 ms** | 0,000 | 178 KB → **190 KB** |
| /sobre | mobile | 91 → **99** | 100 | 96 → **100** | 91 → **100** | 2,4 s → **0,6 s** | 2,9 s → **2,1 s** | 145 ms → **27 ms** | 0,000 | 227 KB → **219 KB** |
| /orcamento | mobile | 96 → **100** | 100 | 96 → **100** | 90 → **100** | 1,9 s → **0,6 s** | 2,4 s → **1,4 s** | 97 ms → **16 ms** | 0,000 | 180 KB → **190 KB** |
| /depoimentos | mobile | 89 → **99** | 100 | 96 → **100** | 91 → **100** | 2,9 s → **0,6 s** | 3,0 s → **2,1 s** | 23 ms → **8 ms** | 0,000 | 249 KB → **224 KB** |
| /faq | mobile | 90 → **100** | 100 | 96 → **100** | 90 → **100** | 2,8 s → **0,6 s** | 2,9 s → **1,4 s** | 0 ms → **28 ms** | 0,000 | 172 KB → **182 KB** |

### 13.3 Lighthouse desktop por rota (antes → depois)

O desktop não podia piorar. Todas as rotas foram a 100 em todas as categorias.

| Rota | Modo | Perf. | Acess. | Boas práticas | SEO | FCP | LCP | TBT | CLS | Peso |
|---|---|---|---|---|---|---|---|---|---|---|
| / | desktop | 97 → **100** | 96 → **100** | 96 → **100** | 91 → **100** | 0,8 s → **0,2 s** | 1,0 s → **0,6 s** | 0 ms | 0,056 → **0,000** | 934 KB → **558 KB** |
| /inicio | desktop | 98 → **100** | 96 → **100** | 96 → **100** | 91 → **100** | 0,8 s → **0,2 s** | 1,0 s → **0,6 s** | 0 ms | 0,000 | 944 KB → **575 KB** |
| /portfolio | desktop | 99 → **100** | 96 → **100** | 96 → **100** | 91 → **100** | 0,8 s → **0,2 s** | 0,9 s → **0,7 s** | 0 ms | 0,000 | 481 KB → **434 KB** |
| /portfolio/quarto-casal | desktop | 99 → **100** | 100 | 96 → **100** | 91 → **100** | 0,8 s → **0,2 s** | 0,8 s → **0,5 s** | 0 ms | 0,000 | 422 KB → **293 KB** |
| /portfolio/cozinha-gourmet | desktop | 99 → **100** | 100 | 96 → **100** | 91 → **100** | 0,8 s → **0,2 s** | 0,8 s → **0,5 s** | 0 ms | 0,001 → **0,000** | 262 KB → **231 KB** |
| /portfolio/closet-aberto | desktop | 99 → **100** | 100 | 96 → **100** | 91 → **100** | 0,8 s → **0,2 s** | 0,8 s → **0,5 s** | 0 ms | 0,000 | 335 KB → **251 KB** |
| /portfolio/banheiro-amadeirado | desktop | 99 → **100** | 100 | 96 → **100** | 91 → **100** | 0,8 s → **0,2 s** | 0,8 s → **0,5 s** | 0 ms | 0,001 → **0,000** | 426 KB → **293 KB** |
| /portfolio/escritorio-home-office | desktop | 99 → **100** | 100 | 96 → **100** | 91 → **100** | 0,8 s → **0,2 s** | 0,8 s → **0,5 s** | 0 ms | 0,000 | 264 KB → **221 KB** |
| /portfolio/cozinha-armario-grafite | desktop | 99 → **100** | 100 | 96 → **100** | 91 → **100** | 0,8 s → **0,2 s** | 0,8 s → **0,5 s** | 0 ms | 0,000 | 233 KB → **213 KB** |
| /mostruario | desktop | 99 → **100** | 96 → **100** | 96 → **100** | 90 → **100** | 0,8 s → **0,2 s** | 0,8 s → **0,5 s** | 0 ms | 0,000 | 180 KB → **190 KB** |
| /sobre | desktop | 99 → **100** | 100 | 96 → **100** | 91 → **100** | 0,8 s → **0,2 s** | 0,8 s → **0,5 s** | 0 ms | 0,000 | 244 KB → **214 KB** |
| /orcamento | desktop | 100 | 100 | 96 → **100** | 90 → **100** | 0,5 s → **0,2 s** | 0,5 s | 0 ms | 0,012 → **0,000** | 180 KB → **190 KB** |
| /depoimentos | desktop | 99 → **100** | 100 | 96 → **100** | 91 → **100** | 0,6 s → **0,2 s** | 0,6 s → **0,5 s** | 0 ms | 0,054 → **0,000** | 204 KB → **202 KB** |
| /faq | desktop | 100 | 100 | 96 → **100** | 90 → **100** | 0,7 s → **0,2 s** | 0,7 s → **0,5 s** | 0 ms | 0,001 → **0,000** | 172 KB → **182 KB** |

Nas três rotas sem foto acima da dobra (`/mostruario`, `/orcamento`, `/faq`), o peso sobe cerca de 10 KB. São as fontes, que antes vinham do Google Fonts e não entravam na conta da página, e agora ficam no próprio domínio. Com isso, o FCP caiu de 1,9–2,8 s para 0,6 s.

### 13.4 Capturas (360, 390, 414 e 768 px)

São capturas de página inteira do build final, em `auditoria/rodada-mobile/capturas/<largura>/<rota>.jpg`, com o menu aberto em `menu-aberto.jpg` (só nas larguras de celular). Em todas as rotas e larguras: nada sai da lateral da tela, os alvos de toque têm pelo menos 44 px (fora o checkbox do orçamento), e o botão do WhatsApp não cobre setas nem links.

| Rota | | | | |
|---|---|---|---|---|
| `inicio` | [360](rodada-mobile/capturas/360/inicio.jpg) | [390](rodada-mobile/capturas/390/inicio.jpg) | [414](rodada-mobile/capturas/414/inicio.jpg) | [768](rodada-mobile/capturas/768/inicio.jpg) |
| `portfolio` | [360](rodada-mobile/capturas/360/portfolio.jpg) | [390](rodada-mobile/capturas/390/portfolio.jpg) | [414](rodada-mobile/capturas/414/portfolio.jpg) | [768](rodada-mobile/capturas/768/portfolio.jpg) |
| `portfolio-quarto-casal` | [360](rodada-mobile/capturas/360/portfolio-quarto-casal.jpg) | [390](rodada-mobile/capturas/390/portfolio-quarto-casal.jpg) | [414](rodada-mobile/capturas/414/portfolio-quarto-casal.jpg) | [768](rodada-mobile/capturas/768/portfolio-quarto-casal.jpg) |
| `mostruario` | [360](rodada-mobile/capturas/360/mostruario.jpg) | [390](rodada-mobile/capturas/390/mostruario.jpg) | [414](rodada-mobile/capturas/414/mostruario.jpg) | [768](rodada-mobile/capturas/768/mostruario.jpg) |
| `sobre` | [360](rodada-mobile/capturas/360/sobre.jpg) | [390](rodada-mobile/capturas/390/sobre.jpg) | [414](rodada-mobile/capturas/414/sobre.jpg) | [768](rodada-mobile/capturas/768/sobre.jpg) |
| `orcamento` | [360](rodada-mobile/capturas/360/orcamento.jpg) | [390](rodada-mobile/capturas/390/orcamento.jpg) | [414](rodada-mobile/capturas/414/orcamento.jpg) | [768](rodada-mobile/capturas/768/orcamento.jpg) |
| `depoimentos` | [360](rodada-mobile/capturas/360/depoimentos.jpg) | [390](rodada-mobile/capturas/390/depoimentos.jpg) | [414](rodada-mobile/capturas/414/depoimentos.jpg) | [768](rodada-mobile/capturas/768/depoimentos.jpg) |
| `faq` | [360](rodada-mobile/capturas/360/faq.jpg) | [390](rodada-mobile/capturas/390/faq.jpg) | [414](rodada-mobile/capturas/414/faq.jpg) | [768](rodada-mobile/capturas/768/faq.jpg) |
| `404` | [360](rodada-mobile/capturas/360/404.jpg) | [390](rodada-mobile/capturas/390/404.jpg) | [414](rodada-mobile/capturas/414/404.jpg) | [768](rodada-mobile/capturas/768/404.jpg) |

### 13.5 O que ficou abaixo da meta, e por quê

- **LCP mobile de `/` e `/inicio`: 3,0 s (meta 2,5 s).** A Performance passa (94), mas o LCP simulado não. O Lighthouse estima o LCP com um modelo (Lantern) que soma todas as requisições abertas antes do maior paint: o CSS, as fontes, o JS do Angular e a foto do hero (no celular, o recorte retrato em AVIF de 480 px, com 11 KB e `fetchpriority="high"`). Num Chrome de verdade, com a mesma limitação de rede e CPU, o LCP medido foi igual ao FCP (cerca de 0,4 s), porque o hero já vem pronto no HTML pré-renderizado. Para baixar o número simulado ainda mais, seria preciso adiar o JS do Angular para depois do LCP, e o caminho certo para isso é a hidratação do Angular 16+. O upgrade está fora do escopo, porque já tem issue própria. Entre execuções, a home varia de 2,5 a 3,0 s.
- **Checkbox de consentimento do orçamento (24 × 24 px).** Fica abaixo dos 44 px do resto do site. O formulário tem issue própria, por isso o checkbox não foi mexido. O Lighthouse não reclama, porque 24 px é o mínimo do WCAG 2.2 AA.
- **Vão abaixo do comparador antes/depois em `/portfolio` no celular.** O trilho do carrossel tem a altura do par mais alto (o da cozinha, em retrato), e os pares em paisagem deixam espaço vazio embaixo. Isso já acontecia antes desta rodada (mesmas medidas, 453 px de trilho e 267 px de quadro a 390 px de largura) e não mexe com CLS, porque a altura é fixa desde o primeiro paint. Corrigir exige mudar o layout do carrossel, e esta rodada não mudou comportamento visual que não fosse de toque ou acessibilidade.
- **Fotos e textos de exemplo.** As capturas mostram os dados fictícios de contato e os depoimentos de exemplo. Os dois têm issue própria.
