import { HTTP_INTERCEPTORS, HttpClient } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { ApiError } from '@shared/models/api-error.model';
import { ErroInterceptor } from './erro.interceptor';
import { httpInterceptorProviders } from './index';

describe('interceptors HTTP', () => {
  let cliente: HttpClient;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [...httpInterceptorProviders],
    });
    cliente = TestBed.inject(HttpClient);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('registra o interceptor de erro', () => {
    expect(httpInterceptorProviders.map((p) => p.provide)).toEqual([HTTP_INTERCEPTORS]);
    expect(httpInterceptorProviders.map((p) => p.useClass)).toEqual([ErroInterceptor]);
    expect(httpInterceptorProviders.every((p) => p.multi)).toBeTrue();
  });

  it('não manda Authorization (o site não tem login)', () => {
    cliente.get('/x').subscribe();
    const req = http.expectOne('/x');
    expect(req.request.headers.has('Authorization')).toBeFalse();
    req.flush({});
  });

  it('converte a falha em ApiError com o detail do ProblemDetail', () => {
    let erro: unknown;
    cliente.get('/x').subscribe({ error: (e) => (erro = e) });
    http.expectOne('/x').flush({ detail: 'Requisição inválida' }, { status: 400, statusText: 'Bad Request' });
    expect(erro instanceof ApiError).toBeTrue();
    expect((erro as ApiError).status).toBe(400);
    expect((erro as ApiError).mensagem).toBe('Requisição inválida');
  });

  it('usa a mensagem padrão quando o servidor não diz o motivo', () => {
    let erro: unknown;
    cliente.get('/x').subscribe({ error: (e) => (erro = e) });
    http.expectOne('/x').flush('', { status: 500, statusText: 'Server Error' });
    expect((erro as ApiError).status).toBe(500);
    expect((erro as ApiError).mensagem).toBe('Falha na comunicação com o servidor');
  });
});
