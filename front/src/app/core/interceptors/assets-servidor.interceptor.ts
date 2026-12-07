import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { readFileSync } from 'fs';
import { join, normalize } from 'path';
import { Observable, of, throwError } from 'rxjs';

const PASTA_BROWSER = join(process.cwd(), 'dist/wl-moveis-sob-medida-front/browser');

/**
 * Só no servidor (prerender): atende GET de `assets/*.json` lendo o arquivo do build do browser,
 * já que o HTTP relativo não funciona no Node.
 */
@Injectable()
export class AssetsServidorInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (req.method !== 'GET' || !/^assets\/.+\.json$/.test(req.url)) {
      return next.handle(req);
    }
    const arquivo = normalize(join(PASTA_BROWSER, req.url));
    if (arquivo.indexOf(PASTA_BROWSER) !== 0) {
      return throwError(new Error('Caminho inválido'));
    }
    try {
      return of(new HttpResponse({ status: 200, body: JSON.parse(readFileSync(arquivo, 'utf8')) }));
    } catch (e) {
      return throwError(e);
    }
  }
}
