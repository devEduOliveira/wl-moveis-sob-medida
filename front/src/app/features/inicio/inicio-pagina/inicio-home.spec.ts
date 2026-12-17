import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { InicioPaginaComponent } from './inicio-pagina.component';
import { InicioModule } from '../inicio.module';

// O orçamento tem página própria (/orcamento).
const DESTINO_ORCAMENTO = '/orcamento';

@Component({ template: '' })
class VaziaComponent {}

describe('Home (Card 2)', () => {
  let fixture: ComponentFixture<InicioPaginaComponent>;
  let raiz: HTMLElement;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VaziaComponent],
      imports: [
        InicioModule,
        RouterTestingModule.withRoutes([
          { path: 'portfolio', component: VaziaComponent },
          { path: 'orcamento', component: VaziaComponent },
          { path: 'contato', component: VaziaComponent },
          { path: 'inicio', component: VaziaComponent },
        ]),
      ],
    }).compileComponents();
    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(InicioPaginaComponent);
    document.body.appendChild(fixture.nativeElement);
    raiz = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    if (raiz.parentNode) {
      raiz.parentNode.removeChild(raiz);
    }
  });

  const botao = (texto: string): HTMLElement | undefined =>
    Array.from(raiz.querySelectorAll<HTMLElement>('a, button')).find((e) => (e.textContent || '').trim() === texto);

  const titulos = (): string[] => Array.from(raiz.querySelectorAll('h2')).map((h) => (h.textContent || '').trim());

  it('CA-1: o hero mostra imagem com alt não vazio antes da primeira seção', () => {
    const primeiraSecao = raiz.querySelector('h2') as HTMLElement;
    const img = raiz.querySelector('img') as HTMLImageElement;
    expect(img).not.toBeNull();
    expect((img.getAttribute('alt') || '').trim().length).toBeGreaterThan(0);
    expect(img.compareDocumentPosition(primeiraSecao) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('CA-1: o hero tem os botões com os textos exatos, na ordem primário e secundário', () => {
    const a = botao('Solicitar um Orçamento') as HTMLElement;
    const b = botao('Ver Portfólio') as HTMLElement;
    expect(a).toBeDefined();
    expect(b).toBeDefined();
    expect(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(a.classList.contains('botao--primario')).toBe(true);
    expect(b.classList.contains('botao--secundario')).toBe(true);
  });

  it('CA-2: clicar em "Ver Portfólio" navega para /portfolio', async () => {
    expect(botao('Ver Portfólio')).toBeDefined();
    (botao('Ver Portfólio') as HTMLElement).click();
    await fixture.whenStable();
    expect(router.url).toBe('/portfolio');
  });

  it('CA-3: clicar em "Solicitar um Orçamento" navega para o destino de orçamento (/orcamento)', async () => {
    expect(botao('Solicitar um Orçamento')).toBeDefined();
    (botao('Solicitar um Orçamento') as HTMLElement).click();
    await fixture.whenStable();
    expect(router.url).toBe(DESTINO_ORCAMENTO);
  });

  it('CA-4: tem h1 no hero e as seis seções seguintes com título, na ordem pedida', () => {
    expect(raiz.querySelectorAll('h1').length).toBe(1);
    const t = titulos();
    expect(t.length).toBe(6);
    expect(t[0]).toMatch(/portf[óo]lio|projetos/i);
    expect(t[1]).toMatch(/servi[çc]os/i);
    expect(t[2]).toMatch(/antes/i);
    expect(t[3]).toMatch(/depoimentos|clientes/i);
    expect(t[4]).toMatch(/or[çc]amento/i);
    expect(t[5]).toMatch(/fale com a gente|contato/i);
    const h1 = raiz.querySelector('h1') as HTMLElement;
    const primeiroH2 = raiz.querySelector('h2') as HTMLElement;
    expect(h1.compareDocumentPosition(primeiroH2) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('os cards de ambiente levam ao portfólio já filtrado pelo ambiente (e não existe mais /servicos)', () => {
    const links = Array.from(raiz.querySelectorAll<HTMLAnchorElement>('app-vitrine-ambientes a.ambiente__link')).map((a) => a.getAttribute('href'));
    expect(links).toEqual([
      '/portfolio?ambiente=cozinha',
      '/portfolio?ambiente=quarto',
      '/portfolio?ambiente=banheiro',
      '/portfolio?ambiente=closet',
      '/portfolio?ambiente=escrit%C3%B3rio',
    ]);
    expect(raiz.querySelectorAll('a[href^="/servicos"]').length).toBe(0);
  });

  it('nenhum rótulo ou título de seção é numerado', () => {
    const textos = Array.from(raiz.querySelectorAll('.rotulo-secao, h2')).map((e) => (e.textContent || '').trim());
    expect(textos.filter((t) => /^\d/.test(t))).toEqual([]);
  });

  it('o mural leva a um projeto diferente em cada foto, com nome e ambiente sobre a imagem', () => {
    const links = Array.from(raiz.querySelectorAll<HTMLAnchorElement>('a.mural__link'));
    expect(links.length).toBe(6);
    expect(new Set(links.map((a) => a.getAttribute('href'))).size).toBe(6);
    links.forEach((a) => {
      const legenda = a.querySelector('.mural__legenda') as HTMLElement;
      expect(legenda.classList).toContain('legenda-vidro');
      expect(getComputedStyle(legenda).position).toBe('absolute');
      expect(legenda.textContent?.trim()).not.toBe('');
    });
  });

  it('CA-4: todo título de seção é não vazio', () => {
    expect(titulos().filter((x) => x.length === 0)).toEqual([]);
  });

  it('CA-5: a chamada final (seção "Peça seu orçamento") tem link para o orçamento com o mesmo destino do CA-3; o contato vem depois, antes do rodapé', async () => {
    const secoes = raiz.querySelectorAll('section');
    expect(secoes.length).toBe(7);
    expect(secoes[secoes.length - 1].querySelector('app-bloco-contato')).not.toBeNull();
    const ultima = secoes[secoes.length - 2] as HTMLElement;
    const link = Array.from(ultima.querySelectorAll<HTMLElement>('a, button')).find((e) => /or[çc]amento/i.test(e.textContent || '')) as HTMLElement;
    expect(link).toBeDefined();
    link.click();
    await fixture.whenStable();
    expect(router.url).toBe(DESTINO_ORCAMENTO);
  });

  it('CA-6: toda img tem atributo alt presente', () => {
    const imgs = Array.from(raiz.querySelectorAll('img'));
    expect(imgs.length).toBeGreaterThanOrEqual(1);
    expect(imgs.filter((i) => !i.hasAttribute('alt')).length).toBe(0);
  });

  it('CA-7: a 360px de largura não há rolagem horizontal', () => {
    const caixa = document.createElement('div');
    caixa.style.width = '360px';
    caixa.style.overflowX = 'auto';
    document.body.appendChild(caixa);
    caixa.appendChild(raiz);
    expect(raiz.querySelector('h1')).not.toBeNull();
    expect(caixa.scrollWidth).toBeLessThanOrEqual(360);
    document.body.removeChild(caixa);
  });

  it('CA-8: todo link e botão é focável na ordem do documento, sem tabindex positivo, e mostra contorno ao receber foco', () => {
    // Controle desabilitado (seta no fim do carrossel) não recebe foco, como manda o HTML.
    const itens = Array.from(raiz.querySelectorAll<HTMLElement>('a, button:not(:disabled)'));
    expect(itens.length).toBeGreaterThanOrEqual(3);
    for (const el of itens) {
      expect(el.tabIndex).toBe(0);
      if (el.tagName === 'A') {
        expect(el.hasAttribute('href')).toBe(true);
      }
      el.focus();
      expect(document.activeElement).toBe(el);
      const css = getComputedStyle(el);
      expect(css.outlineStyle).not.toBe('none');
      expect(parseFloat(css.outlineWidth)).toBeGreaterThan(0);
    }
  });

  it('CA-11: renderiza sem console.error', () => {
    const erro = spyOn(console, 'error');
    const f = TestBed.createComponent(InicioPaginaComponent);
    f.detectChanges();
    expect(erro).not.toHaveBeenCalled();
    f.destroy();
  });
});
