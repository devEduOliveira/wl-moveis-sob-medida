import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpParams } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';

import { ConfigService } from '../services/config.service';
import { ApiService } from './api.service';

describe('ApiService', () => {
  let api: ApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [{ provide: ConfigService, useValue: { apiUrl: 'http://api.teste/v1' } }],
    });
    api = TestBed.inject(ApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('monta a URL a partir do ambiente e entrega a resposta', () => {
    let resposta: unknown;
    api.get('recurso').subscribe((r) => (resposta = r));
    const req = http.expectOne('http://api.teste/v1/recurso');
    expect(req.request.method).toBe('GET');
    req.flush({ ok: true });
    expect(resposta).toEqual({ ok: true });
  });

  it('não duplica a barra quando o caminho já começa com ela', () => {
    api.get('/recurso').subscribe();
    http.expectOne('http://api.teste/v1/recurso').flush({});
  });

  it('repassa os parâmetros da consulta', () => {
    api.get('recurso', new HttpParams().set('q', 'x')).subscribe();
    const req = http.expectOne((r) => r.url === 'http://api.teste/v1/recurso');
    expect(req.request.params.get('q')).toBe('x');
    req.flush({});
  });

  it('envia o corpo no POST', () => {
    api.post('recurso', { a: 1 }).subscribe();
    const req = http.expectOne('http://api.teste/v1/recurso');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ a: 1 });
    req.flush({});
  });

  it('postUrl envia para a URL absoluta, sem prefixar a API, com os cabeçalhos dados', () => {
    api.postUrl('https://formspree.io/f/abc', { a: 1 }, { Accept: 'application/json' }).subscribe();
    const req = http.expectOne('https://formspree.io/f/abc');
    expect(req.request.method).toBe('POST');
    expect(req.request.headers.get('Accept')).toBe('application/json');
    expect(req.request.body).toEqual({ a: 1 });
    req.flush({});
  });
});
