import { HTTP_INTERCEPTORS, HttpClient } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { AuthService } from '../auth/auth.service';
import { ApiError } from '@shared/models/api-error.model';
import { AuthInterceptor } from './auth.interceptor';
import { ErroInterceptor } from './erro.interceptor';
import { httpInterceptorProviders } from './index';

describe('interceptors HTTP', () => {
  let cliente: HttpClient;
  let http: HttpTestingController;
  let token: string | null;

  beforeEach(() => {
    token = null;
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        {
          provide: AuthService,
          useValue: {
            get token() {
              return token;
            },
          },
        },
        ...httpInterceptorProviders,
      ],
    });
    cliente = TestBed.inject(HttpClient);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('registra os dois interceptors, na ordem: token primeiro, erro depois', () => {
    expect(httpInterceptorProviders.map((p) => p.provide)).toEqual([HTTP_INTERCEPTORS, HTTP_INTERCEPTORS]);
    expect(httpInterceptorProviders.map((p) => p.useClass)).toEqual([AuthInterceptor, ErroInterceptor]);
    expect(httpInterceptorProviders.every((p) => p.multi)).toBeTrue();
  });

  it('anexa o token como Bearer quando há sessão', () => {
    token = 'abc';
    cliente.get('/x').subscribe();
    const req = http.expectOne('/x');
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc');
    req.flush({});
  });

  it('não manda Authorization sem token', () => {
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
