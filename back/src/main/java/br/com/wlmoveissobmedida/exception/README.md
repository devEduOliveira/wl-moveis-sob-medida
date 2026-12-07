# exception

Exceções de negócio, sem status HTTP: `RegraDeNegocioException` (violou uma regra) e `RecursoNaoEncontradoException` (e as filhas `...NotFoundException`, uma por recurso). Quem traduz exceção em resposta HTTP é só o `handler/GlobalExceptionHandler`.
