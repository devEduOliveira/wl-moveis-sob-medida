import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject, throwError } from 'rxjs';

import { ApiError } from '@shared/models/api-error.model';
import { OrcamentoModule } from '../orcamento.module';
import { OrcamentoService } from '../orcamento.service';
import { OrcamentoPaginaComponent } from './orcamento-pagina.component';

describe('OrcamentoPaginaComponent', () => {
  let servico: { enviar: jasmine.Spy };

  function montar(query: { [k: string]: string } = {}) {
    servico = { enviar: jasmine.createSpy('enviar').and.returnValue(of({ protocolo: 'WL-ABC', simulado: true })) };
    TestBed.configureTestingModule({
      imports: [OrcamentoModule, RouterTestingModule],
      providers: [
        { provide: OrcamentoService, useValue: servico },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap(query) } } },
      ],
    });
    const f = TestBed.createComponent(OrcamentoPaginaComponent);
    f.detectChanges();
    return f;
  }

  function preencher(f: any, extra: object = {}): void {
    f.componentInstance.form.setValue({
      nome: 'Maria Silva',
      telefone: '(11) 91234-5678',
      email: '',
      ambiente: 'Cozinha',
      medidas: '3 x 2 m',
      descricao: 'Armários até o teto',
      aceite: true,
      ...extra,
    });
    f.detectChanges();
  }

  const q = (f: any, s: string) => f.nativeElement.querySelector(s) as HTMLElement;

  it('tem os campos do pedido, upload de várias fotos e os dois botões de envio', () => {
    const f = montar();
    ['#orc-nome', '#orc-telefone', '#orc-email', '#orc-ambiente', '#orc-medidas', '#orc-descricao', '#orc-fotos', '#orc-aceite'].forEach((s) =>
      expect(q(f, s)).not.toBeNull()
    );
    expect((q(f, '#orc-fotos') as HTMLInputElement).multiple).toBe(true);
    expect(q(f, '[data-teste=orcamento-enviar]').textContent).toContain('Enviar pedido');
    expect(q(f, '[data-teste=orcamento-whatsapp]').textContent).toContain('Enviar pelo WhatsApp');
  });

  it('enviar vazio não chama o serviço, mostra os erros e leva o foco ao nome', () => {
    const f = montar();
    q(f, '[data-teste=orcamento-enviar]').click();
    f.detectChanges();
    expect(servico.enviar).not.toHaveBeenCalled();
    const erros = Array.from(f.nativeElement.querySelectorAll('[data-teste=campo-erro]')).map((e: any) => e.textContent.replace('Erro: ', '').trim());
    expect(erros).toEqual([
      'Informe seu nome.',
      'Informe um telefone ou WhatsApp.',
      'Escolha o ambiente.',
      'Conte o que você precisa.',
      'Marque a caixa para podermos entrar em contato.',
    ]);
    expect(document.activeElement === q(f, '#orc-nome') || document.activeElement === document.body).toBe(true);
    expect(q(f, '.resumo').getAttribute('role')).toBe('alert');
  });

  it('valida telefone, e-mail e tamanho da descrição', () => {
    const f = montar();
    preencher(f, { telefone: '123', email: 'x@', descricao: 'curto' });
    f.componentInstance.enviar();
    f.detectChanges();
    expect(f.componentInstance.erro('telefone')).toContain('DDD');
    expect(f.componentInstance.erro('email')).toContain('e-mail válido');
    expect(f.componentInstance.erro('descricao')).toContain('mínimo de 10');
    expect(servico.enviar).not.toHaveBeenCalled();
  });

  it('com tudo certo, envia os dados e mostra a confirmação com protocolo e o aviso de simulação', () => {
    const f = montar();
    preencher(f);
    f.componentInstance.enviar();
    f.detectChanges();
    expect(servico.enviar).toHaveBeenCalledTimes(1);
    expect(servico.enviar.calls.mostRecent().args[0]).toEqual({
      nome: 'Maria Silva',
      telefone: '(11) 91234-5678',
      email: '',
      ambiente: 'Cozinha',
      medidas: '3 x 2 m',
      descricao: 'Armários até o teto',
    });
    expect(q(f, '[data-teste=orcamento-sucesso]').textContent).toContain('WL-ABC');
    expect(q(f, '[data-teste=orcamento-simulado]')).not.toBeNull();
    expect(q(f, '[data-teste=orcamento-form]')).toBeNull();
  });

  it('falha no envio mostra a mensagem do erro e mantém o formulário preenchido', () => {
    const f = montar();
    servico.enviar.and.returnValue(throwError(new ApiError(500, 'Servidor fora do ar')));
    preencher(f);
    f.componentInstance.enviar();
    f.detectChanges();
    expect(q(f, '[data-teste=orcamento-erro]').textContent).toContain('Servidor fora do ar');
    expect(f.componentInstance.enviando).toBe(false);
    expect(f.componentInstance.form.value.nome).toBe('Maria Silva');
  });

  it('enquanto envia, o botão fica desabilitado e diz "Enviando…"', fakeAsync(() => {
    const f = montar();
    const s = new Subject<any>();
    servico.enviar.and.returnValue(s);
    preencher(f);
    f.componentInstance.enviar();
    f.detectChanges();
    const botao = q(f, '[data-teste=orcamento-enviar]') as HTMLButtonElement;
    expect(botao.disabled).toBe(true);
    expect(botao.textContent).toContain('Enviando');
    s.next({ protocolo: 'WL-1', simulado: false });
    tick();
    f.detectChanges();
    expect(q(f, '[data-teste=orcamento-sucesso]')).not.toBeNull();
    expect(q(f, '[data-teste=orcamento-simulado]')).toBeNull();
  }));

  it('o WhatsApp valida (sem exigir o aceite) e abre a conversa com a mensagem montada', () => {
    const f = montar();
    const abrir = jasmine.createSpy('open');
    const doc = (f.componentInstance as any).document as Document;
    spyOnProperty(doc, 'defaultView', 'get').and.returnValue({ open: abrir } as any);
    preencher(f, { aceite: false });
    f.componentInstance.enviarWhatsapp();
    expect(abrir).toHaveBeenCalledTimes(1);
    const [url, alvo, opcoes] = abrir.calls.mostRecent().args;
    expect(url).toMatch(/^https:\/\/wa\.me\/5511900000000\?text=/);
    const texto = decodeURIComponent(url.split('text=')[1]);
    expect(texto).toContain('Nome: Maria Silva');
    expect(texto).toContain('Ambiente: Cozinha');
    expect(texto).toContain('Medidas aproximadas: 3 x 2 m');
    expect(texto).toContain('O que preciso: Armários até o teto');
    expect(alvo).toBe('_blank');
    expect(opcoes).toBe('noopener');
  });

  it('o WhatsApp com campo faltando não abre nada e mostra os erros', () => {
    const f = montar();
    const abrir = jasmine.createSpy('open');
    spyOnProperty((f.componentInstance as any).document as Document, 'defaultView', 'get').and.returnValue({ open: abrir } as any);
    f.componentInstance.enviarWhatsapp();
    f.detectChanges();
    expect(abrir).not.toHaveBeenCalled();
    expect(f.componentInstance.erro('nome')).toBe('Informe seu nome.');
  });

  it('recusa arquivo que não é foto, aceita as boas com preview e permite remover', () => {
    const f = montar();
    const boa = new File([new Uint8Array(500)], 'sala.jpg', { type: 'image/jpeg' });
    const ruim = new File(['x'], 'nota.pdf', { type: 'application/pdf' });
    const entrada = { files: [boa, ruim], value: 'x' } as unknown as HTMLInputElement;
    f.componentInstance.escolherFotos(entrada);
    f.detectChanges();
    expect(f.componentInstance.fotos.length).toBe(1);
    expect(f.nativeElement.querySelectorAll('.preview').length).toBe(1);
    expect((q(f, '.preview__imagem') as HTMLImageElement).alt).toContain('sala.jpg');
    expect(q(f, '.erros-fotos').textContent).toContain('nota.pdf');
    expect(entrada.value).toBe('');
    (q(f, '.preview__remover') as HTMLButtonElement).click();
    f.detectChanges();
    expect(f.nativeElement.querySelectorAll('.preview').length).toBe(0);
  });

  it('o limite de fotos desabilita o upload', () => {
    const f = montar();
    const arquivos = Array.from({ length: 7 }, (_, i) => new File(['x'], `f${i}.jpg`, { type: 'image/jpeg' }));
    f.componentInstance.escolherFotos({ files: arquivos, value: '' } as unknown as HTMLInputElement);
    f.detectChanges();
    expect(f.componentInstance.fotos.length).toBe(6);
    expect((q(f, '#orc-fotos') as HTMLInputElement).disabled).toBe(true);
    expect(q(f, '.erros-fotos').textContent).toContain('máximo');
  });

  it('?ambiente= escolhe o ambiente no formulário (ignora maiúsculas) e valor desconhecido é ignorado', () => {
    expect(montar({ ambiente: 'quarto' }).componentInstance.form.value.ambiente).toBe('Quarto');
    TestBed.resetTestingModule();
    expect(montar({ ambiente: 'garagem' }).componentInstance.form.value.ambiente).toBe('');
  });

  it('"Fazer outro pedido" limpa o formulário e volta a mostrar o formulário', () => {
    const f = montar();
    preencher(f);
    f.componentInstance.enviar();
    f.detectChanges();
    f.componentInstance.novoPedido();
    f.detectChanges();
    expect(q(f, '[data-teste=orcamento-form]')).not.toBeNull();
    expect(f.componentInstance.form.value.nome).toBe('');
  });
});
