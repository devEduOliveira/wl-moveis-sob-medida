# environments

Um arquivo por ambiente, todos com as mesmas chaves. `environment.ts` é o de desenvolvimento; `staging` e `prod` entram pelo `fileReplacements` do `angular.json` (`ng build --configuration=staging`, `ng build --prod`). Só configuração pública: nada de segredo.
