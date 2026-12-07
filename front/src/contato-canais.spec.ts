// Testes do card "Contato e canais". Entram pela porta pública: LayoutComponent (botão flutuante, uma vez para as 5 páginas,
// pois todas rodam dentro do layout) e a seção "Fale com a gente" (#contato) da home, que substituiu a página /contato.
// O Instagram fica só no rodapé. Os dados vêm do ConfigService, trocado por um fake em cada teste.
// Não automatizáveis aqui:
//  - CA-9 (Tab real e Enter): o Karma não simula a tecla Tab do navegador; provamos que cada interativo é <a href>/<button>
//    alcançável (sem tabindex negativo), o que dá foco e Enter nativos. O contorno visível global já é provado em estrutura-base.spec.ts (CA-13).
//  - CA-12: `npm run build`, `npm run test:ci` e prerender são os comandos do gate.
// CA-11 é coberto pelos testes de tokens de estrutura-base.spec.ts (marcados lá).
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { ConfigService } from './app/core/services/config.service';
import { LayoutComponent } from './app/core/layout/layout.component';
import { InicioModule } from './app/features/inicio/inicio.module';
import { InicioPaginaComponent } from './app/features/inicio/inicio-pagina/inicio-pagina.component';
import { SITE_CONFIG } from './app/core/config/site.config';
import { SharedModule } from './app/shared/shared.module';

declare const require: {
  context(path: string, deep?: boolean, filter?: RegExp): { keys(): string[]; <T>(id: string): T };
};
const srcTexto = require.context('!!raw-loader!./app', true, /\.(ts|html|scss)$/);
const texto = (m: any): string => (typeof m === 'string' ? m : m && typeof m.default === 'string' ? m.default : '');

const SITE_A = {
  telefone: '(21) 98888-7777',
  whatsapp: 'https://wa.me/5521988887777',
  endereco: 'Av. Teste, 5 - Centro, Rio de Janeiro - RJ',
  instagram: 'https://www.instagram.com/perfil-teste',
  urlSite: 'https://exemplo.test',
};

// A home tem mais de um observador (o mapa e o surgir ao rolar): o disparo vale para todos.
class FakeIO {
  static todos: FakeIO[] = [];
  constructor(public cb: (e: Array<{ isIntersecting: boolean }>) => void) {
    FakeIO.todos.push(this);
  }
  static disparar(v: boolean): void {
    FakeIO.todos.forEach((o) => o.cb([{ isIntersecting: v }]));
  }
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

function montar<T>(comp: any, site: any) {
  TestBed.configureTestingModule({
    declarations: [comp],
    imports: [SharedModule, RouterTestingModule],
    providers: [{ provide: ConfigService, useValue: { site, apiUrl: '', autenticacaoObrigatoria: false } }],
  });
  const f = TestBed.createComponent<T>(comp);
  f.detectChanges();
  return f;
}
const layout = (site: any) => montar<LayoutComponent>(LayoutComponent, site);
/** Monta a home e entrega só a seção de contato. */
function contato(site: any) {
  TestBed.configureTestingModule({
    imports: [InicioModule, RouterTestingModule],
    providers: [{ provide: ConfigService, useValue: { site, apiUrl: '', autenticacaoObrigatoria: false } }],
  });
  const f = TestBed.createComponent(InicioPaginaComponent);
  f.detectChanges();
  const nativeElement: any = f.nativeElement.querySelector('#contato');
  return { nativeElement, detectChanges: () => f.detectChanges() };
}
const nome = (el: Element) => (el.getAttribute('aria-label') || el.textContent || '').trim();

describe('Contato e canais', () => {
  let original: any;
  beforeEach(() => {
    original = (window as any).IntersectionObserver;
    FakeIO.todos = [];
    (window as any).IntersectionObserver = FakeIO;
  });
  afterEach(() => {
    (window as any).IntersectionObserver = original;
  });

  describe('CA-1 e CA-2: botão flutuante de WhatsApp', () => {
    it('CA-1: o layout (que envolve as 5 páginas) tem um único botão flutuante de WhatsApp com href do número do config (o rodapé tem só um link de contato)', () => {
      const f = layout(SITE_A);
      const links = f.nativeElement.querySelectorAll('app-whatsapp-flutuante a[href*="wa.me"]');
      expect(links.length).toBe(1);
      expect(links[0].getAttribute('href')).toBe('https://wa.me/5521988887777');
    });

    it('CA-1: o botão abre em nova aba sem expor a origem', () => {
      const a = layout(SITE_A).nativeElement.querySelector('app-whatsapp-flutuante a[href*="wa.me"]');
      expect(a.getAttribute('target')).toBe('_blank');
      expect(a.getAttribute('rel')).toContain('noopener');
    });

    it('CA-1: o botão fica fora do router-outlet (vale para toda página)', () => {
      const a = layout(SITE_A).nativeElement.querySelector('app-whatsapp-flutuante a[href*="wa.me"]');
      expect(a).not.toBeNull();
      expect(a.closest('main')).toBeNull();
    });

    it('CA-2: trocar só o número no config muda o href do botão', () => {
      const f = layout({ ...SITE_A, whatsapp: 'https://wa.me/5531977776666' });
      expect(f.nativeElement.querySelector('app-whatsapp-flutuante a[href*="wa.me"]').getAttribute('href')).toBe('https://wa.me/5531977776666');
    });
  });

  describe('CA-3: telefone', () => {
    it('CA-3: o telefone é um link tel: só com dígitos e código do país', () => {
      const a = contato(SITE_A).nativeElement.querySelector('a[href^="tel:"]');
      expect(a.getAttribute('href')).toMatch(/^tel:\+?5521988887777$/);
      expect(a.textContent).toContain('(21) 98888-7777');
    });

    it('CA-3: o link do telefone é alcançável por teclado (sem tabindex negativo)', () => {
      const a = contato(SITE_A).nativeElement.querySelector('a[href^="tel:"]');
      expect(a.getAttribute('tabindex')).not.toBe('-1');
    });

    it('CA-3: sem telefone no config, nenhum link tel: é renderizado', () => {
      const f = contato({ ...SITE_A, telefone: '' });
      expect(f.nativeElement.querySelector('a[href^="tel:"]')).toBeNull();
    });
  });

  describe('CA-4: mapa sob demanda', () => {
    it('CA-4: com o mapa fora da tela não existe iframe', () => {
      const f = contato(SITE_A);
      expect(f.nativeElement.querySelector('iframe')).toBeNull();
    });

    it('CA-4: ao entrar na área visível, o iframe passa a existir com src do Google Maps e title', () => {
      const f = contato(SITE_A);
      expect(FakeIO.todos.length).toBeGreaterThan(0);
      FakeIO.disparar(true);
      f.detectChanges();
      const ifr = f.nativeElement.querySelector('iframe');
      expect(ifr.getAttribute('src')).toContain('google.com/maps');
      expect((ifr.getAttribute('title') || '').trim()).not.toBe('');
    });

    it('CA-4: notificação de "não visível" não cria o iframe', () => {
      const f = contato(SITE_A);
      FakeIO.disparar(false);
      f.detectChanges();
      expect(f.nativeElement.querySelector('iframe')).toBeNull();
    });

    it('CA-4: sem IntersectionObserver não cria iframe e oferece link para o Google Maps', () => {
      (window as any).IntersectionObserver = undefined;
      const f = contato(SITE_A);
      expect(f.nativeElement.querySelector('iframe')).toBeNull();
      expect(f.nativeElement.querySelector('a[href*="google.com/maps"]')).not.toBeNull();
    });
  });

  describe('CA-5 e CA-7: Instagram', () => {
    it('CA-5: o link do Instagram (no rodapé) usa o href do config, nova aba e rel noopener', () => {
      const f = layout(SITE_A);
      const a = f.nativeElement.querySelector('app-footer a[href="https://www.instagram.com/perfil-teste"]');
      expect(a.getAttribute('target')).toBe('_blank');
      expect(a.getAttribute('rel')).toContain('noopener');
    });

    it('CA-7: sem Instagram o rodapé segue mostrando o endereço, sem link de Instagram e sem erro no console', () => {
      const erro = spyOn(console, 'error');
      const f = layout({ ...SITE_A, instagram: '' });
      expect(f.nativeElement.querySelector('app-footer').textContent).toContain(SITE_A.endereco);
      expect(f.nativeElement.querySelectorAll('a[href*="instagram"]').length).toBe(0);
      expect(erro).not.toHaveBeenCalled();
    });
  });

  describe('CA-6: valores só no config', () => {
    it('CA-6: nenhum arquivo de src/app (fora do config e de specs) repete telefone, WhatsApp, endereço ou Instagram', () => {
      const valores = [SITE_CONFIG.telefone, SITE_CONFIG.whatsapp, SITE_CONFIG.whatsapp.replace(/\D/g, ''), SITE_CONFIG.endereco, SITE_CONFIG.instagram];
      const achados = srcTexto
        .keys()
        .filter((k) => !/site\.config\.ts$/.test(k) && !/\.spec\.ts$/.test(k))
        .filter((k) => valores.some((v) => texto(srcTexto(k)).indexOf(v) >= 0));
      expect(achados).toEqual([]);
    });

    it('CA-6: a seção de contato mostra o endereço vindo do config', () => {
      expect(contato(SITE_A).nativeElement.textContent).toContain('Av. Teste, 5 - Centro, Rio de Janeiro - RJ');
    });
  });

  describe('CA-8: acessibilidade', () => {
    it('CA-8: botão flutuante, links e telefone têm nome acessível', () => {
      const l = layout(SITE_A).nativeElement.querySelector('app-whatsapp-flutuante a[href*="wa.me"]');
      expect(nome(l)).not.toBe('');
      TestBed.resetTestingModule();
      const c = contato(SITE_A).nativeElement;
      const links = c.querySelectorAll('a[href^="tel:"], a[href*="instagram"], a[href*="google.com/maps"]');
      expect(links.length).toBeGreaterThanOrEqual(2);
      links.forEach((a: Element) => expect(nome(a)).not.toBe(''));
    });

    it('CA-8: toda imagem tem alt não vazio', () => {
      const f = contato(SITE_A);
      FakeIO.disparar(true);
      f.detectChanges();
      f.nativeElement.querySelectorAll('img').forEach((i: Element) => expect((i.getAttribute('alt') || '').trim()).not.toBe(''));
      expect(f.nativeElement.querySelector('a[href^="tel:"]')).not.toBeNull();
    });
  });

  describe('CA-9: teclado', () => {
    it('CA-9: todo interativo de contato é link com href ou botão, sem tabindex negativo', () => {
      const f = contato(SITE_A);
      const inter = f.nativeElement.querySelectorAll('a, button, [tabindex]');
      expect(inter.length).toBeGreaterThanOrEqual(2);
      inter.forEach((e: Element) => {
        expect(e.getAttribute('tabindex')).not.toBe('-1');
        if (e.tagName === 'A') {
          expect(e.getAttribute('href')).not.toBeNull();
        }
      });
    });
  });

  describe('CA-10: 360px', () => {
    it('CA-10: em 360px o layout com o botão flutuante não passam de 360px de largura', () => {
      @Component({ selector: 'app-host-360', template: '<app-layout></app-layout>' })
      class Host {}
      TestBed.configureTestingModule({
        declarations: [Host, LayoutComponent],
        imports: [SharedModule, RouterTestingModule],
        providers: [{ provide: ConfigService, useValue: { site: SITE_A } }],
      });
      const f = TestBed.createComponent(Host);
      const el: HTMLElement = f.nativeElement;
      el.style.display = 'block';
      el.style.width = '360px';
      document.body.appendChild(el);
      try {
        f.detectChanges();
        const a = el.querySelector('app-whatsapp-flutuante a[href*="wa.me"]') as HTMLElement;
        expect(a).not.toBeNull();
        expect(el.scrollWidth).toBeLessThanOrEqual(360);
        // O botão é `position: fixed` (canto inferior direito da JANELA, não do container de 360px): ele precisa caber na janela
        // e não pode aumentar a largura do conteúdo (já provado pelo scrollWidth acima).
        const r = a.getBoundingClientRect();
        expect(r.left).toBeGreaterThanOrEqual(0);
        expect(r.right).toBeLessThanOrEqual(window.innerWidth);
      } finally {
        document.body.removeChild(el);
      }
    });
  });
});
