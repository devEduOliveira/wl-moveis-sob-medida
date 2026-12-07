# resources

`application.yml`: configuração base e um perfil por ambiente (`local`, `test`, `dev`, `prod`). Segredos só por variável de ambiente (`${DB_SENHA}`). Migrations de banco (Flyway/Liquibase) entram em `db/migration` quando o projeto sair do H2.
