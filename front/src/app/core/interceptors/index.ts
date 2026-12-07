import { HTTP_INTERCEPTORS } from '@angular/common/http';

import { AuthInterceptor } from './auth.interceptor';
import { ErroInterceptor } from './erro.interceptor';

/** Ordem importa: o primeiro da lista é o primeiro a ver a requisição e o último a ver a resposta. */
export const httpInterceptorProviders = [
  { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
  { provide: HTTP_INTERCEPTORS, useClass: ErroInterceptor, multi: true },
];
