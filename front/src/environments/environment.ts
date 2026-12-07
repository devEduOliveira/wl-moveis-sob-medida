/**
 * Ambiente de DESENVOLVIMENTO (padrão do `ng serve`). Cada ambiente tem um arquivo irmão com as MESMAS chaves
 * (environment.staging.ts, environment.prod.ts); o angular.json troca um pelo outro em `fileReplacements`.
 * Nunca ponha segredo aqui: o bundle do navegador é público.
 */
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  // Endpoint do formulário de orçamento (Formspree ou Web3Forms), ex.: 'https://formspree.io/f/abc123'. Vazio = envio simulado (nada sai do navegador).
  orcamentoEndpoint: '',
  autenticacaoObrigatoria: false,
};
