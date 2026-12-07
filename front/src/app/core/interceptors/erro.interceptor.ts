import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { ApiError } from '@shared/models/api-error.model';

/** Converte qualquer falha de HTTP em `ApiError` (um formato só para as telas tratarem). Lê o `detail` do ProblemDetail do back, quando houver. */
@Injectable()
export class ErroInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next
      .handle(req)
      .pipe(catchError((erro: HttpErrorResponse) => throwError(new ApiError(erro.status, erro.error?.detail || 'Falha na comunicação com o servidor'))));
  }
}
