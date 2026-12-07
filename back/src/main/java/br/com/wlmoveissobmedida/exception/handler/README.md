# exception/handler

`GlobalExceptionHandler`: o ÚNICO lugar que transforma exceção em resposta HTTP (formato `ProblemDetail`, RFC 7807). Todo ramo novo (400, 404, 422, 500...) ganha teste.
