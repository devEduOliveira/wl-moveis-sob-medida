import { Component, NgZone } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, flush, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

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
  function fotos(): HTMLImageElement[] {
    return Array.from(el().querySelectorAll('img')).filter((i) => !!i.closest('button')) as HTMLImageElement[];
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
    function abrirPrimeiro(): void {
      ir('/portfolio');
      ir(hrefsDetalhe()[0]);
    }

    it('CA-5: mostra o vídeo (video ou iframe do YouTube/Cloudinary) antes da galeria de fotos', fakeAsync(() => {
      abrirPrimeiro();
      const p = player() as Element;
      expect(p).not.toBeNull();
      const src = p.getAttribute('src') || p.getAttribute('data-src') || '';
      expect(src).toMatch(/youtube(-nocookie)?\.com|res\.cloudinary\.com/);
      const foto = fotos()[0];
      expect(foto).toBeDefined();
      // eslint-disable-next-line no-bitwise
      expect(p.compareDocumentPosition(foto) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }));

    it('CA-6: o vídeo tem autoplay, muted, loop, playsinline e poster', fakeAsync(() => {
      abrirPrimeiro();
      const p = player() as HTMLElement;
      if (p.tagName === 'VIDEO') {
        ['autoplay', 'muted', 'loop', 'playsinline'].forEach((a) => expect(p.hasAttribute(a)).toBe(true));
        expect((p.getAttribute('poster') || '').length).toBeGreaterThan(0);
      } else {
        const src = p.getAttribute('src') || '';
        expect(src).toContain('autoplay=1');
        expect(src).toContain('mute=1');
        expect(src).toContain('loop=1');
        expect(src).toContain('playsinline=1');
      }
    }));

    it('CA-7: mostra a legenda "vídeo gerado a partir de fotos reais"', fakeAsync(() => {
      abrirPrimeiro();
      expect(el().textContent).toContain('vídeo gerado a partir de fotos reais');
    }));

    it('CA-8: clicar numa foto abre o lightbox e Esc fecha devolvendo o foco', fakeAsync(() => {
      abrirPrimeiro();
      expect(el().querySelector('[role="dialog"]')).toBeNull();
      const botao = fotos()[0].closest('button') as HTMLButtonElement;
      botao.focus();
      botao.click();
      f.detectChanges();
      tick(50);
      f.detectChanges();
      expect(el().querySelector('[role="dialog"]')).not.toBeNull();
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      el().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      (document.activeElement || document.body).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      tick(50);
      f.detectChanges();
      expect(el().querySelector('[role="dialog"]')).toBeNull();
      expect(document.activeElement).toBe(botao);
    }));

    it('CA-8: setas navegam entre as fotos no lightbox', fakeAsync(() => {
      abrirPrimeiro();
      expect(fotos().length).toBeGreaterThan(1);
      (fotos()[0].closest('button') as HTMLButtonElement).click();
      f.detectChanges();
      tick(50);
      f.detectChanges();
      const dialogo = el().querySelector('[role="dialog"]') as HTMLElement;
      const antes = (dialogo.querySelector('img') as HTMLImageElement).getAttribute('src');
      (document.activeElement || dialogo).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
      f.detectChanges();
      const depois = (dialogo.querySelector('img') as HTMLImageElement).getAttribute('src');
      expect(depois).not.toBe(antes);
      (document.activeElement || dialogo).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
      f.detectChanges();
      expect((dialogo.querySelector('img') as HTMLImageElement).getAttribute('src')).toBe(antes);
    }));

    it('CA-9: há projeto com slider e projeto sem slider (sem renderizar o slider)', fakeAsync(() => {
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

    it('CA-11: imagens da galeria têm loading="lazy"', fakeAsync(() => {
      abrirPrimeiro();
      expect(fotos().length).toBeGreaterThan(0);
      fotos().forEach((i) => expect(i.getAttribute('loading')).toBe('lazy'));
    }));

    it('CA-12: toda img do detalhe tem alt não vazio', fakeAsync(() => {
      abrirPrimeiro();
      const imgs = Array.from(el().querySelectorAll('img'));
      expect(imgs.length).toBeGreaterThan(0);
      imgs.forEach((i) => expect((i.getAttribute('alt') || '').trim().length).toBeGreaterThan(0));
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
