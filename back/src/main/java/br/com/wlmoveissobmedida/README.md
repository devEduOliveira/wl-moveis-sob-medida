# Pacote base

Na raiz fica só `WlMoveisSobMedidaApplication` (ponto de entrada do Spring Boot). O resto segue a organização de pastas dos serviços da empresa, em hexagonal:

| Pasta | Papel |
|---|---|
| `controller` | entrada REST (adaptador de entrada) |
| `service` | casos de uso e regra de aplicação |
| `repository` | acesso a dados (adaptador de saída) |
| `queue` | filas e mensageria (produtores e consumidores) |
| `job` | tarefas agendadas |
| `domain` | `entity`, `enumeration`, `converter`, `vo`, `dto`, `mapper`, `validator` |
| `exception` | exceções de negócio e o handler global (`exception/handler`) |
| `interceptor`, `configuration`, `constant`, `util` | transversais |

As regras de dependência estão no `ESTRUTURA.md` do projeto na esteira (`estrutura/back/`) e são conferidas pelo `ArquiteturaHexagonalTest`.
