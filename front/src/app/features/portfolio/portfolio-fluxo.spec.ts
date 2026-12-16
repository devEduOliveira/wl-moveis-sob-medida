import { Component, NgZone } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, flush, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { COMPARACOES, PROJETOS } from './portfolio.conteudo';

@Component({ selector: 'app-teste-raiz', template: '<router-outlet></router-outlet>' })
class RaizTesteComponent {}

const AMBIENTES = ['cozinha', 'quarto', 'banheiro', 'closet', 'escritório'];
const SELETOR_SLIDER = '[role="slider"], input[type="range"]';

function texto(el: Element): string {
  return (el.textContent || '').trim().toLowerCase();
}

describe('Portfólio e página do projeto', () => {
  let f: ComponentFixture<RaizTesteComponent>;
  let router: Router;
  let zone: NgZone;

  // Os pedaços sob demanda são carregados antes: o primeiro carregamento dentro de um fakeAsync deixaria o timer do webpack
  // na fila, e o teste falharia ou passaria conforme a ordem sorteada.
  beforeAll(async () => {
    await import('./portfolio.module');
    await import('img-comparison-slider');
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RaizTesteComponent],
      imports: [RouterTestingModule.withRoutes([{ path: 'portfolio', loadChildren: () => import('./portfolio.module').then((m) => m.PortfolioModule) }])],
    });
    f = TestBed.createComponent(RaizTesteComponent);
    router = TestBed.inject(Router);
    zone = TestBed.inject(NgZone);
  });

  function ir(url: string): void {
    zone.run(() => router.navigateByUrl(url));
    flush();
    tick(50);
    f.detectChanges();
  }
  function el(): HTMLElement {
    return f.nativeElement as HTMLElement;
  }
  function cards(): HTMLElement[] {
    // cada foto do mosaico é um link (`a.tile`) com o ambiente no overlay
    return Array.from(el().querySelectorAll('a.tile')) as HTMLElement[];
  }
  function chips(): HTMLButtonElement[] {
    return Array.from(el().querySelectorAll('button[app-chip-filtro]')) as HTMLButtonElement[];
  }
  function chip(nome: string): HTMLButtonElement {
    return chips().filter((c) => texto(c) === nome)[0];
  }
  function hrefsDetalhe(): string[] {
    return cards().map((c) => (c as HTMLAnchorElement).getAttribute('href') as string);
  }
  function player(): Element | null {
    return el().querySelector('video, iframe');
  }
  function miniaturas(): HTMLButtonElement[] {
    return Array.from(el().querySelectorAll('button.miniatura')) as HTMLButtonElement[];
  }

  it('CA-1: lista os projetos em cards e cada card tem link para /portfolio/<slug>', fakeAsync(() => {
    ir('/portfolio');
    expect(cards().length).toBeGreaterThan(0);
    cards().forEach((c) => {
      const a = c as HTMLAnchorElement;
      expect(a).not.toBeNull();
      expect(a.getAttribute('href')).toMatch(/^\/portfolio\/[^/?]+$/);
    });
  }));

  it('CA-2: mostra os cinco filtros de ambiente', fakeAsync(() => {
    ir('/portfolio');
    const nomes = chips().map(texto);
    AMBIENTES.forEach((a) => expect(nomes).toContain(a));
  }));

  it('CA-2: clicar em "cozinha" mostra só projetos de cozinha', fakeAsync(() => {
    ir('/portfolio');
    const total = cards().length;
    chip('cozinha').click();
    flush();
    tick(50);
    f.detectChanges();
    expect(cards().length).toBeGreaterThan(0);
    expect(cards().length).toBeLessThan(total);
    cards().forEach((c) => expect(texto(c.querySelector('.tile__ambiente') as Element)).toBe('cozinha'));
  }));

  it('CA-3: clicar no filtro não recria a página e a URL passa a ter ?ambiente=cozinha', fakeAsync(() => {
    ir('/portfolio');
    const raiz = el().querySelector('router-outlet') as Element;
    chip('cozinha').click();
    flush();
    tick(50);
    f.detectChanges();
    expect(router.url).toBe('/portfolio?ambiente=cozinha');
    expect(el().querySelector('router-outlet')).toBe(raiz);
  }));

  it('CA-4: abrir /portfolio?ambiente=cozinha filtra e marca só o chip de cozinha', fakeAsync(() => {
    ir('/portfolio?ambiente=cozinha');
    expect(cards().length).toBeGreaterThan(0);
    cards().forEach((c) => expect(texto(c.querySelector('.tile__ambiente') as Element)).toBe('cozinha'));
    expect(chip('cozinha').getAttribute('aria-pressed')).toBe('true');
    expect(chip('quarto').getAttribute('aria-pressed')).toBe('false');
  }));

  it('CA-4: sem parâmetro mostra todos, com só o chip "todos" marcado (borda)', fakeAsync(() => {
    ir('/portfolio');
    expect(chips().length).toBe(6);
    chips().forEach((c) => expect(c.getAttribute('aria-pressed')).toBe(texto(c) === 'todos' ? 'true' : 'false'));
  }));

  describe('página do projeto', () => {
    // Hoje nenhum projeto tem par real de antes e depois: o par é emprestado dos ilustrativos só durante o teste.
    const ultimo = PROJETOS[PROJETOS.length - 1];
    function comParNoUltimoProjeto(): void {
      ultimo.antes = COMPARACOES[0].antes;
      ultimo.depois = COMPARACOES[0].depois;
    }
    afterEach(() => {
      delete ultimo.antes;
      delete ultimo.depois;
    });

    function abrirPrimeiro(): void {
      ir('/portfolio');
      ir(hrefsDetalhe()[0]);
    }

    it('CA-5: todo projeto abre no visor da foto grande, sem vídeo de exemplo e sem a seção "Galeria do projeto"', fakeAsync(() => {
      ir('/portfolio');
      hrefsDetalhe().forEach((h) => {
        ir(h);
        expect(player()).toBeNull();
        expect(el().querySelector('app-video-projeto')).toBeNull();
        expect(el().querySelector('app-visor-projeto h1')).not.toBeNull();
        expect(el().querySelectorAll('img.visor__foto--ativa').length).toBe(1);
        // com uma foto só, o visor não mostra miniaturas
        const fotosDoVisor = el().querySelectorAll('img.visor__foto').length;
        expect(miniaturas().length).toBe(fotosDoVisor > 1 ? fotosDoVisor : 0);
        expect(el().textContent).not.toContain('Galeria do projeto');
        expect(el().textContent).not.toContain('vídeo gerado a partir de fotos reais');
      });
    }));

    it('CA-8: miniatura e setas do teclado trocam a foto grande', fakeAsync(() => {
      abrirPrimeiro();
      const grande = () => (el().querySelector('img.visor__foto--ativa') as HTMLImageElement).getAttribute('src');
      const primeira = grande();
      miniaturas()[1].click();
      f.detectChanges();
      expect(grande()).not.toBe(primeira);
      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
      f.detectChanges();
      expect(grande()).toBe(primeira);
    }));

    it('CA-9: há projeto com slider e projeto sem slider (sem renderizar o slider)', fakeAsync(() => {
      comParNoUltimoProjeto();
      ir('/portfolio');
      const hrefs = hrefsDetalhe();
      let com = 0;
      let sem = 0;
      hrefs.forEach((h) => {
        ir(h);
        if (el().querySelector(SELETOR_SLIDER)) {
          com++;
        } else {
          sem++;
        }
      });
      expect(com).toBeGreaterThan(0);
      expect(sem).toBeGreaterThan(0);
    }));

    it('CA-10: o slider é focável (teclado) e tem alt nas duas imagens', fakeAsync(() => {
      comParNoUltimoProjeto();
      ir('/portfolio');
      const h = hrefsDetalhe().filter((x) => {
        ir(x);
        return !!el().querySelector(SELETOR_SLIDER);
      })[0];
      expect(h).toBeDefined();
      ir(h);
      const slider = el().querySelector(SELETOR_SLIDER) as HTMLElement;
      expect(slider.tabIndex).toBeGreaterThanOrEqual(0);
      const imgs = Array.from((slider.closest('section, figure, div') as HTMLElement).querySelectorAll('img'));
      expect(imgs.length).toBeGreaterThanOrEqual(2);
      imgs.forEach((i) => expect((i.getAttribute('alt') || '').trim().length).toBeGreaterThan(0));
    }));

    it('CA-11: as miniaturas têm loading="lazy"', fakeAsync(() => {
      abrirPrimeiro();
      expect(miniaturas().length).toBeGreaterThan(1);
      miniaturas().forEach((m) => expect((m.querySelector('img') as HTMLImageElement).getAttribute('loading')).toBe('lazy'));
    }));

    it('CA-12: toda foto do detalhe tem alt não vazio e toda miniatura tem o rótulo no botão', fakeAsync(() => {
      abrirPrimeiro();
      const imgs = Array.from(el().querySelectorAll('img')).filter((i) => !i.closest('button.miniatura'));
      expect(imgs.length).toBeGreaterThan(0);
      imgs.forEach((i) => expect((i.getAttribute('alt') || '').trim().length).toBeGreaterThan(0));
      miniaturas().forEach((m) => expect((m.getAttribute('aria-label') || '').trim().length).toBeGreaterThan(0));
    }));
  });

  it('CA-12: toda img da lista tem alt não vazio', fakeAsync(() => {
    ir('/portfolio');
    const imgs = Array.from(el().querySelectorAll('img'));
    expect(imgs.length).toBeGreaterThan(0);
    imgs.forEach((i) => expect((i.getAttribute('alt') || '').trim().length).toBeGreaterThan(0));
  }));

  it('CA-14: chips e cards são alcançáveis por Tab (tabindex não negativo)', fakeAsync(() => {
    ir('/portfolio');
    expect(chips().length).toBe(6);
    chips().forEach((c) => expect(c.tabIndex).toBeGreaterThanOrEqual(0));
    cards().forEach((c) => expect(c.tabIndex).toBeGreaterThanOrEqual(0));
  }));

  // CA-11 (vídeo só carrega perto da viewport), CA-13 (360px), CA-15 (lint de tokens, já coberto
  // por src/estrutura-base.spec.ts sobre os estilos novos) e CA-16 (build/test:ci): dependem de
  // layout/IntersectionObserver reais ou de comandos; não automatizáveis de forma estável aqui.
});
