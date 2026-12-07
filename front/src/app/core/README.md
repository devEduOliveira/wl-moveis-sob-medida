# core

O que existe uma única vez na aplicação. O `CoreModule` só é importado no `AppModule` (e protege contra importação dupla).

- `api/`: cliente HTTP base. `auth/`: sessão e token. `interceptors/`: tratamento transversal de HTTP. `services/`: serviços globais (configuração). `layout/`: casca da aplicação. `utils/`: funções puras.
