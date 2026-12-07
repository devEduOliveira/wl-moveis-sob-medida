# features

Uma pasta por funcionalidade: módulo e rotas próprios, carregada sob demanda no `app-routing.module.ts`. Dentro: `<feature>.module.ts`, `<feature>-routing.module.ts`, `<feature>.service.ts`, `models/` e uma pasta por tela/componente. Uma feature não importa outra: o que for comum sobe para `shared/`.
