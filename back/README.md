# wl-moveis-sob-medida-back (hexagonal)

Template de serviço **Java 21 + Spring Boot 3.5**. As pastas são as dos serviços da empresa (`controller`, `service`, `repository`, `domain/{entity,dto,mapper,...}`, `exception`, `configuration`, `queue`, `job`...) e as dependências só apontam para dentro, como na hexagonal. Todos os nomes são genéricos: ao gerar o projeto, pacote e artefato são trocados.

```
mvn test                 # unitários + integração + guarda da arquitetura
mvn spring-boot:run      # sobe com o perfil local (H2 em memória) em http://localhost:8080
```

A tarefa inicial (`POST /api/tarefas`, `GET /api/tarefas`, `GET /api/tarefas/{id}`) atravessa todas as pastas: use-a como referência e apague quando começar o domínio real.

As regras de onde cada coisa vai ficam FORA do repositório, no `ESTRUTURA.md` do projeto na esteira (`repo-volumes/<projeto>/estrutura/back/`, editável em Projetos → Estrutura). Cada pasta tem um README curto com o papel dela.

Mutação: `mvn test-compile org.pitest:pitest-maven:mutationCoverage` (a esteira configura o PIT sozinha, com o plugin do JUnit 5, e **ignora os pacotes `configuration` e `config`**, que só ligam beans). Meta do template: 100% dos mutantes mortos; código novo precisa nascer com teste que perceba a quebra (asserção com valor exato, não "não nulo").
