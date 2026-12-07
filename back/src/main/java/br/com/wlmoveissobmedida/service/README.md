# service

Os casos de uso: orquestram entidade, repository e produtores de fila, e devolvem `dto` (nunca entidade). A transação começa aqui (`@Transactional`). Sem `HttpServletRequest`, sem status HTTP, sem conhecer o controller. Clientes HTTP e integrações com outros sistemas entram em subpastas (`service/http`, `service/integracao`) quando precisar.
