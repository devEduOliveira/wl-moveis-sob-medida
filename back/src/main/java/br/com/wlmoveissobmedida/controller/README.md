# controller

Entrada REST: só traduz HTTP <-> `service`. Recebe e devolve `dto`, valida com `@Valid`, não tem regra de negócio, não acessa repository nem entidade, não tem try/catch (o `GlobalExceptionHandler` trata os erros). Endpoints sem autenticação vão em `controller/unsecure`.
