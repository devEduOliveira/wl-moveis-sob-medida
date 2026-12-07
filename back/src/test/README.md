# Testes

Uma pasta de teste para cada pasta do código, com o mesmo nome.

- `domain/`, `util/`, `exception/`: unitários, Java puro (rápidos).
- `service/`, `job/`: unitários com Mockito no repository e nos produtores (sem Spring, sem banco).
- `controller/*IntegrationTest`: sobem o contexto Spring com H2 e chamam a API de verdade (perfil `test`).
- `ArquiteturaHexagonalTest`: ArchUnit; falha se uma pasta depender do que não deve (regras no `ESTRUTURA.md` do projeto na esteira, `estrutura/back/`).
