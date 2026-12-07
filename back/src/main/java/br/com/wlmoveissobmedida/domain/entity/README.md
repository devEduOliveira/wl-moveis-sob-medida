# domain/entity

Entidades JPA com as regras que valem sempre (criar, mudar de estado). Construtor sem argumentos só para o JPA; objetos nascem por fábrica estática (`Tarefa.nova`). A API nunca devolve entidade: devolve `dto` pelo `mapper`.
