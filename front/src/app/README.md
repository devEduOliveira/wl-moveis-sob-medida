# app

Módulo raiz (`AppModule`), rotas (`AppRoutingModule`) e componente raiz. Organização:

- `core/`: o que existe UMA vez na aplicação (serviços singleton, interceptors, guards de rota, SEO, layout). Importado só no `AppModule`.
- `shared/`: o que várias features reutilizam (componentes, diretivas, models, constantes, validadores). Importado por cada feature, sem estado.
- `features/`: uma pasta por funcionalidade, com módulo e rotas próprios, carregada sob demanda (lazy loading).
- `@types/`: tipos globais.

Regra de dependência: `features` usa `shared` e `core`; `shared` não importa `features`; `core` não importa `features`.
