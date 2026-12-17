# shared

O que várias features reutilizam, sem estado e sem providers: `components/`, `directives/`, `models/`, `constants/`, `validators/`. O `SharedModule` as declara e exporta (junto com `CommonModule` e os módulos de formulário). Não importa nada de `features/`.
