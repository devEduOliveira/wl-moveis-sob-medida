import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { ApiService } from '@core/api/api.service';
import { ConfigService } from '@core/services/config.service';
import { ApiError } from '@shared/models/api-error.model';
import { ATRASO_SIMULADO_MS, formData, OrcamentoService } from './orcamento.service';

const dados = { nome: ' Ana ', telefone: '11912345678', email: 'a@b.com', ambiente: 'Quarto', medidas: ' 3x2 ', descricao: ' guarda-roupa ' };

describe('OrcamentoService', () => {
  function criar(endpoint: string, api: Partial<ApiService> = {}): OrcamentoService {
    TestBed.configureTestingModule({
      providers: [
        { provide: ApiService, useValue: api },
        { provide: ConfigService, useValue: { orcamentoEndpoint: endpoint } },
      ],
    });
    return TestBed.inject(OrcamentoService);
  }

  it('sem endpoint, simula o envio depois de um atraso e marca simulado', fakeAsync(() => {
    const s = criar('', { postUrl: jasmine.createSpy('postUrl') });
    let r: any = null;
    s.enviar(dados, []).subscribe((x) => (r = x));
    tick(ATRASO_SIMULADO_MS - 1);
    expect(r).toBeNull();
    tick(1);
    expect(r.simulado).toBe(true);
    expect(r.protocolo).toMatch(/^WL-[A-Z0-9]+$/);
    expect(s.simulado).toBe(true);
    expect(TestBed.inject(ApiService).postUrl).not.toHaveBeenCalled();
  }));

  it('com endpoint, envia multipart pelo ApiService.postUrl com o cabeçalho Accept e não marca simulado', () => {
    const postUrl = jasmine.createSpy('postUrl').and.returnValue(of({ ok: true }));
    const s = criar('https://formspree.io/f/abc', { postUrl });
    let r: any = null;
    s.enviar(dados, [new File(['x'], 'foto.jpg', { type: 'image/jpeg' })]).subscribe((x) => (r = x));
    expect(postUrl).toHaveBeenCalledTimes(1);
    const [url, corpo, cabecalhos] = postUrl.calls.mostRecent().args;
    expect(url).toBe('https://formspree.io/f/abc');
    expect(corpo instanceof FormData).toBe(true);
    expect(cabecalhos).toEqual({ Accept: 'application/json' });
    expect(r.simulado).toBe(false);
    expect(s.simulado).toBe(false);
  });

  it('com endpoint, a falha do servidor chega ao chamador', () => {
    const s = criar('https://formspree.io/f/abc', { postUrl: () => throwError(new ApiError(500, 'falhou')) });
    let erro: any = null;
    s.enviar(dados, []).subscribe(
      () => undefined,
      (e) => (erro = e)
    );
    expect(erro.mensagem).toBe('falhou');
  });
});

describe('formData', () => {
  it('leva os campos aparados e todas as fotos', () => {
    const f = formData(dados, [new File(['1'], 'a.jpg'), new File(['2'], 'b.jpg')]);
    expect(f.get('nome')).toBe('Ana');
    expect(f.get('medidas')).toBe('3x2');
    expect(f.get('descricao')).toBe('guarda-roupa');
    expect(f.get('ambiente')).toBe('Quarto');
    expect(f.getAll('fotos').length).toBe(2);
  });
});
