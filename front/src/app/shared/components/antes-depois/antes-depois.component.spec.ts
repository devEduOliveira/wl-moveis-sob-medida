// Testes do Card 4 "Antes e depois". Entram pelas rotas reais (/inicio e /portfolio) e pelos arquivos como texto,
// sem importar o componente (que ainda não existe). Contrato assumido: o componente tem seletor `app-antes-depois`
// e envolve `<img-comparison-slider>` com `<img slot="first">` e `<img slot="second">`.
// Premissa (pergunta em aberto da spec): "página do projeto" = rota /portfolio, a única existente hoje.
// Limite: o toque (CA-4) é sintético (TouchEvent disparado por script), como a própria spec avisa.
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { AppRoutingModule } from '../../../app-routing.module';

declare const require: {
  (id: string): any;
  context(path: string, deep?: boolean, filter?: RegExp): { keys(): string[]; <T>(id: string): T };
};

const raizTexto = require.context('!!raw-loader!../../../../../', false, /^\.\/package\.json$/);
const bruto: any = raizTexto('./package.json');
const pkg = JSON.parse(typeof bruto === 'string' ? bruto : bruto && bruto.default ? bruto.default : JSON.stringify(bruto));
const scssTexto = require.context('!!raw-loader!./', false, /\.scss$/);

@Component({ selector: 'app-host-antes-depois-teste', template: '<router-outlet></router-outlet>' })
class HostComponent {}

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function comRota(largura: number, rota: string, fn: (raiz: HTMLElement, moldura: HTMLElement) => void | Promise<void>) {
  TestBed.configureTestingModule({ declarations: [HostComponent], imports: [AppRoutingModule, RouterTestingModule] });
  const moldura = document.createElement('div');
  moldura.style.width = largura + 'px';
  moldura.style.overflowX = 'auto';
  document.body.appendChild(moldura);
  try {
    const fixture = TestBed.createComponent(HostComponent);
    moldura.appendChild(fixture.nativeElement);
    await TestBed.inject(Router).navigateByUrl(rota);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    if (fixture.nativeElement.querySelector('img-comparison-slider')) {
      await Promise.race([customElements.whenDefined('img-comparison-slider'), espera(3000)]);
      await espera(50);
      fixture.detectChanges();
    }
    await fn(fixture.nativeElement as HTMLElement, moldura);
  } finally {
    document.body.removeChild(moldura);
  }
}

const slider = (r: HTMLElement) => r.querySelector('app-antes-depois img-comparison-slider') as any;
// Foco, teclado e nome acessível ficam no próprio host <img-comparison-slider> (o shadow DOM da lib não tem role="slider").
const handle = (s: any) => s as HTMLElement | null;
const valor = (s: any) => Number(s.value);

describe('Antes e depois (Card 4)', () => {
  describe('CA-1: usa a lib img-comparison-slider', () => {
    it('CA-1: package.json declara a dependência img-comparison-slider com versão', () => {
      const v = pkg.dependencies && pkg.dependencies['img-comparison-slider'];
      expect(typeof v).toBe('string');
      expect(v).toMatch(/\d+\.\d+/);
    });

    it('CA-1: a Home renderiza <img-comparison-slider> dentro de app-antes-depois', async () => {
      await comRota(800, '/inicio', (r) => {
        expect(r.querySelectorAll('app-antes-depois img-comparison-slider').length).toBeGreaterThanOrEqual(1);
      });
    });
  });

  describe('CA-2: duas imagens sobrepostas e divisor', () => {
    it('CA-2: há uma imagem em slot first e outra em slot second, com mesma posição e tamanho', async () => {
      await comRota(800, '/inicio', (r) => {
        const s = slider(r);
        expect(s).not.toBeNull();
        const a = s.querySelector('img[slot="first"]') as HTMLImageElement;
        const d = s.querySelector('img[slot="second"]') as HTMLImageElement;
        expect(a).not.toBeNull();
        expect(d).not.toBeNull();
        expect(a.getAttribute('src')).not.toBe(d.getAttribute('src'));
        const ra = a.getBoundingClientRect();
        const rd = d.getBoundingClientRect();
        expect(Math.round(ra.left)).toBe(Math.round(rd.left));
        expect(Math.round(ra.top)).toBe(Math.round(rd.top));
      });
    });

    it('CA-2: a posição inicial do divisor é 50 e mudar o valor para 20 e 80 move o divisor', async () => {
      await comRota(800, '/inicio', (r) => {
        const s = slider(r);
        expect(valor(s)).toBe(50);
        s.value = 20;
        expect(valor(s)).toBe(20);
        s.value = 80;
        expect(valor(s)).toBe(80);
      });
    });
  });

  describe('CA-3: arrastar com o mouse', () => {
    it('CA-3: mousedown, mousemove e mouseup à direita aumentam o valor do divisor', async () => {
      await comRota(800, '/inicio', async (r) => {
        const s = slider(r);
        expect(s).not.toBeNull();
        const b = s.getBoundingClientRect();
        const y = b.top + b.height / 2;
        const antes = valor(s);
        s.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, composed: true, clientX: b.left + b.width * 0.5, clientY: y }));
        window.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientX: b.left + b.width * 0.85, clientY: y }));
        await espera(50);
        window.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, clientX: b.left + b.width * 0.85, clientY: y }));
        expect(antes).toBe(50);
        expect(valor(s)).toBeGreaterThan(75);
        expect(valor(s)).toBeLessThanOrEqual(100);
      });
    });
  });

  describe('CA-4: arrastar com toque', () => {
    it('CA-4: touchstart, touchmove e touchend à esquerda diminuem o valor do divisor', async () => {
      await comRota(800, '/inicio', async (r) => {
        const s = slider(r);
        expect(s).not.toBeNull();
        const b = s.getBoundingClientRect();
        const y = b.top + b.height / 2;
        const toque = (x: number) => new Touch({ identifier: 1, target: s, clientX: x, clientY: y, pageX: x, pageY: y });
        const ev = (tipo: string, x: number, fim = false) =>
          new TouchEvent(tipo, {
            bubbles: true,
            composed: true,
            cancelable: true,
            touches: fim ? [] : [toque(x)],
            targetTouches: fim ? [] : [toque(x)],
            changedTouches: [toque(x)],
          });
        s.dispatchEvent(ev('touchstart', b.left + b.width * 0.5));
        s.dispatchEvent(ev('touchmove', b.left + b.width * 0.15));
        window.dispatchEvent(ev('touchmove', b.left + b.width * 0.15));
        await espera(50);
        s.dispatchEvent(ev('touchend', b.left + b.width * 0.15, true));
        expect(valor(s)).toBeLessThan(25);
        expect(valor(s)).toBeGreaterThanOrEqual(0);
      });
    });
  });

  describe('CA-5: teclado e foco visível', () => {
    it('CA-5: o divisor é focável (tabindex 0) e ao receber foco tem contorno visível', async () => {
      await comRota(800, '/inicio', (r) => {
        const s = slider(r);
        expect(s).not.toBeNull();
        const h = handle(s);
        expect(h).not.toBeNull();
        expect((h as HTMLElement).getAttribute('tabindex')).toBe('0');
        (h as HTMLElement).focus();
        expect(document.activeElement).toBe(h);
        const cs = getComputedStyle(h as HTMLElement);
        const contorno = parseFloat(cs.outlineWidth) > 0 && cs.outlineStyle !== 'none';
        const sombra = cs.boxShadow !== 'none';
        expect(contorno || sombra).toBe(true);
      });
    });

    it('CA-5: seta direita aumenta e seta esquerda diminui o valor do divisor', async () => {
      await comRota(800, '/inicio', (r) => {
        const s = slider(r);
        expect(s).not.toBeNull();
        const h = handle(s) as HTMLElement;
        expect(h).not.toBeNull();
        const tecla = (key: string) => h.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }));
        tecla('ArrowRight');
        const dir = valor(s);
        expect(dir).toBeGreaterThan(50);
        tecla('ArrowLeft');
        tecla('ArrowLeft');
        expect(valor(s)).toBeLessThan(dir);
        expect(valor(s)).toBeLessThan(50);
      });
    });
  });

  describe('CA-6: acessibilidade', () => {
    it('CA-6: as duas imagens têm alt descritivo (10+ caracteres) e diferentes entre si', async () => {
      await comRota(800, '/inicio', (r) => {
        const s = slider(r);
        expect(s).not.toBeNull();
        const a = (s.querySelector('img[slot="first"]') as HTMLImageElement).getAttribute('alt') || '';
        const d = (s.querySelector('img[slot="second"]') as HTMLImageElement).getAttribute('alt') || '';
        expect(a.trim().length).toBeGreaterThanOrEqual(10);
        expect(d.trim().length).toBeGreaterThanOrEqual(10);
        expect(a).not.toBe(d);
      });
    });

    it('CA-6: o divisor tem nome acessível (aria-label ou aria-labelledby) não vazio', async () => {
      await comRota(800, '/inicio', (r) => {
        const s = slider(r);
        expect(s).not.toBeNull();
        const h = handle(s) as HTMLElement;
        expect(h).not.toBeNull();
        const nome = (h.getAttribute('aria-label') || '').trim() || (h.getAttribute('aria-labelledby') ? 'ref' : '');
        expect(nome.length).toBeGreaterThan(0);
      });
    });
  });

  describe('CA-7 e CA-8: uso nas páginas', () => {
    it('CA-7: a Home usa app-antes-depois', async () => {
      await comRota(800, '/inicio', (r) => {
        expect(r.querySelectorAll('app-antes-depois').length).toBeGreaterThanOrEqual(1);
      });
    });

    it('CA-8: a página do projeto (/portfolio) usa app-antes-depois', async () => {
      await comRota(800, '/portfolio', (r) => {
        expect(r.querySelectorAll('app-antes-depois').length).toBeGreaterThanOrEqual(1);
      });
    });
  });

  describe('CA-9: 360px sem rolagem horizontal', () => {
    ['/inicio', '/portfolio'].forEach((rota) =>
      it('CA-9: ' + rota + ' com o componente não passa de 360px de largura', async () => {
        await comRota(360, rota, (r, moldura) => {
          expect(r.querySelectorAll('app-antes-depois').length).toBeGreaterThanOrEqual(1);
          expect(moldura.scrollWidth).toBeLessThanOrEqual(360);
          r.querySelectorAll('app-antes-depois').forEach((e) => expect(e.getBoundingClientRect().width).toBeLessThanOrEqual(360));
        });
      })
    );
  });

  describe('CA-10: estilos só com tokens', () => {
    it('CA-10: o scss do componente existe, sem cor hex/rgb/hsl, sem fonte nem px/rem literal (exceto 0 e 1px)', () => {
      const k = scssTexto.keys().find((x) => /antes-depois\.component\.scss$/.test(x));
      expect(k).toBeDefined();
      if (!k) {
        return;
      }
      const m: any = scssTexto(k);
      const css = (typeof m === 'string' ? m : m.default).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
      expect(css.trim().length).toBeGreaterThan(0);
      expect(css).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
      expect(css).not.toMatch(/\b(rgba?|hsla?)\s*\(/);
      expect(css).not.toMatch(/font-family\s*:\s*(?!var\()/);
      expect(css).not.toMatch(/(?<![\w-])(?!0?\.?0*(px|rem|em)\b)(?!1px\b)\d*\.?\d+(px|rem|em)\b/);
    });
  });

  describe('CA-11: rotas sem erro no console', () => {
    ['/inicio', '/portfolio'].forEach((rota) =>
      it('CA-11: ' + rota + ' abre com o componente e sem console.error', async () => {
        const erros: any[] = [];
        const orig = console.error;
        console.error = (...a: any[]) => erros.push(a);
        try {
          await comRota(800, rota, (r) => {
            expect(r.querySelectorAll('app-antes-depois').length).toBeGreaterThanOrEqual(1);
          });
        } finally {
          console.error = orig;
        }
        expect(erros).toEqual([]);
      })
    );
  });
});
