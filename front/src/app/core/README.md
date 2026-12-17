# core

O que existe uma única vez na aplicação. O `CoreModule` só é importado no `AppModule` (e protege contra importação dupla).

- `api/`: cliente HTTP base. `interceptors/`: tratamento transversal de HTTP. `services/`: serviços globais (configuração). `guards/`: guards de rota. `layout/`: casca da aplicação. `utils/`: funções puras.
