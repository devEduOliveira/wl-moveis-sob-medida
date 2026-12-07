# job

Tarefas agendadas (`@Scheduled`). Um job só chama o `service`; não tem regra nem acessa repository. Cada job liga por propriedade (`app.jobs.habilitado`), desligado por padrão, para não rodar em teste nem duplicar em várias instâncias sem querer.
