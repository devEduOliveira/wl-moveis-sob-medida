// Testes do card "Depoimentos, Sobre e FAQ" (rotas /depoimentos, /sobre e /faq), pela rota real (AppRoutingModule).
// Contrato de marcação assumido (Opção A da spec):
//  - depoimento = `app-card-depoimento` (autor em `strong`, ambiente em `app-badge-ambiente`);
//  - nota = elemento `[role="img"]` com aria-label "Nota N de 5"; estrela cheia = descendente com classe
//    cheia/preenchida/filled/ativa (ou caractere ★ se as estrelas forem texto);
//  - Sobre = três `h2` (história, equipe, oficina), cada um dentro de seu `section`/`app-secao`;
//  - FAQ = `button[aria-controls]` por item; painel = elemento com o id de aria-controls, escondido com `hidden`/display none.
// Premissa (CA-2): a página de depoimentos tem ao menos um depoimento com foto e ao menos um sem foto (senão o critério seria vazio).
// CA-8: Enter/Espaço em `button` nativo geram `click`; por isso o teste usa click num <button> real e confere que o cabeçalho é <button>.
// CA-11: lint de tokens aplicado aos .scss novos (features depoimentos/faq e shared estrelas/accordion).
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { AppRoutingModule } from './app/app-routing.module';

declare const require: {
  context(path: string, deep?: boolean, filter?: RegExp): { keys(): string[]; <T>(id: string): T };
};

const scssCtx = require.context('!!raw-loader!./app', true, /(features\/(depoimentos|faq|sobre)|shared\/components\/(estrelas|accordion))\/.*\.scss$/);
function texto(m: any): string {
  return typeof m === 'string' ? m : m && typeof m.default === 'string' ? m.default : JSON.stringify(m);
}
const norm = (s: string | null) => (s || '').replace(/\s+/g, ' ').trim();

@Component({ selector: 'app-host-institucional-teste', template: '<router-outlet></router-outlet>' })
class HostComponent {}

async function comPagina(rota: string, largura: number, fn: (raiz: HTMLElement, moldura: HTMLElement) => void | Promise<void>) {
  TestBed.configureTestingModule({ declarations: [HostComponent], imports: [AppRoutingModule, RouterTestingModule, HttpClientTestingModule] });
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
    await fn(fixture.nativeElement as HTMLElement, moldura);
  } finally {
    document.body.removeChild(moldura);
  }
}

function notaDe(item: Element): { rotulo: string; cheias: number } {
  const el = item.querySelector('[role="img"][aria-label^="Nota"]');
  const rotulo = el ? el.getAttribute('aria-label') || '' : '';
  let cheias = 0;
  if (el) {
    cheias = Array.from(el.querySelectorAll('*')).filter((e) => /cheia|preench|filled|ativa/i.test(e.getAttribute('class') || '')).length;
    if (cheias === 0) cheias = ((el.textContent || '').match(/★/g) || []).length;
  }
  return { rotulo, cheias };
}
function oculto(e: HTMLElement): boolean {
  return e.hasAttribute('hidden') || getComputedStyle(e).display === 'none' || getComputedStyle(e).visibility === 'hidden';
}
const cabecalhos = (raiz: HTMLElement) => Array.from(raiz.querySelectorAll<HTMLButtonElement>('button[aria-controls]'));
const painelDe = (b: HTMLElement) => document.getElementById(b.getAttribute('aria-controls') || '');
const PAGINAS = ['/depoimentos', '/sobre', '/faq'];

describe('Depoimentos, Sobre e FAQ', () => {
  describe('Depoimentos', () => {
    it('CA-1: cada depoimento mostra nome, ambiente e nota em estrelas com tantas cheias quanto a nota', async () => {
      await comPagina('/depoimentos', 360, (raiz) => {
        const itens = Array.from(raiz.querySelectorAll('app-card-depoimento'));
        expect(itens.length).toBeGreaterThan(0);
        itens.forEach((i) => {
          expect(norm(i.querySelector('strong')?.textContent || '')).not.toBe('');
          expect(norm(i.querySelector('app-badge-ambiente')?.textContent || '')).not.toBe('');
          const { rotulo, cheias } = notaDe(i);
          const m = /^Nota ([1-5]) de 5$/.exec(rotulo);
          expect(m).not.toBeNull();
          expect(cheias).toBe(Number(m ? m[1] : -1));
        });
      });
    });

    it('CA-2: depoimento sem foto não tem img e depoimento com foto tem img com alt descritivo', async () => {
      const erro = spyOn(console, 'error');
      await comPagina('/depoimentos', 360, (raiz) => {
        const itens = Array.from(raiz.querySelectorAll('app-card-depoimento'));
        const com = itens.filter((i) => i.querySelector('img'));
        const sem = itens.filter((i) => !i.querySelector('img'));
        expect(com.length).toBeGreaterThan(0);
        expect(sem.length).toBeGreaterThan(0);
        com.forEach((i) => {
          const alt = norm(i.querySelector('img')?.getAttribute('alt') || '');
          expect(alt.length).toBeGreaterThanOrEqual(8);
        });
      });
      expect(erro).not.toHaveBeenCalled();
    });

    it('CA-3: as estrelas têm equivalente textual "Nota N de 5" e as estrelas em si ficam fora do leitor de tela', async () => {
      await comPagina('/depoimentos', 360, (raiz) => {
        const notas = Array.from(raiz.querySelectorAll('app-card-depoimento [role="img"][aria-label^="Nota"]'));
        expect(notas.length).toBeGreaterThan(0);
        notas.forEach((n) => {
          expect(n.getAttribute('aria-label')).toMatch(/^Nota [1-5] de 5$/);
          expect(n.querySelectorAll('[role="img"]').length).toBe(0);
        });
      });
    });
  });

  describe('Sobre', () => {
    it('CA-4: mostra os blocos identificáveis (história, como trabalhamos, só MDF e oficina), cada um com conteúdo, e não tem equipe', async () => {
      await comPagina('/sobre', 360, (raiz) => {
        const h2s = Array.from(raiz.querySelectorAll('h2'));
        [/hist[óo]ria/i, /como trabalhamos/i, /s[óo] mdf/i, /oficina/i].forEach((re) => {
          const achados = h2s.filter((h) => re.test(norm(h.textContent)));
          expect(achados.length).toBe(1);
          const bloco = achados.length ? (achados[0].closest('section, app-secao') as HTMLElement) : null;
          expect(bloco).not.toBeNull();
          expect(norm(bloco ? bloco.textContent : '').length).toBeGreaterThan(norm(achados.length ? achados[0].textContent : '').length + 20);
        });
        expect(h2s.filter((h) => /equipe/i.test(norm(h.textContent))).length).toBe(0);
      });
    });
  });

  describe('FAQ', () => {
    it('CA-6: o FAQ tem ao menos quatro itens: prazo, materiais, garantia e formas de pagamento', async () => {
      await comPagina('/faq', 360, (raiz) => {
        const titulos = cabecalhos(raiz).map((b) => norm(b.textContent).toLowerCase());
        expect(titulos.length).toBeGreaterThanOrEqual(4);
        [/prazo/, /materia(l|is)/, /garantia/, /pagamento/].forEach((re) => {
          expect(titulos.filter((t) => re.test(t)).length).toBeGreaterThanOrEqual(1);
        });
      });
    });

    it('CA-7: cada cabeçalho é um button com aria-expanded="false" e aria-controls apontando para um painel existente', async () => {
      await comPagina('/faq', 360, (raiz) => {
        const bs = cabecalhos(raiz);
        expect(bs.length).toBeGreaterThanOrEqual(4);
        const ids = bs.map((b) => b.getAttribute('aria-controls'));
        expect(new Set(ids).size).toBe(bs.length);
        bs.forEach((b) => {
          expect(b.tagName).toBe('BUTTON');
          expect(b.getAttribute('aria-expanded')).toBe('false');
          expect(painelDe(b)).not.toBeNull();
        });
      });
    });

    it('CA-7: ao ativar o cabeçalho, aria-expanded vira "true" e volta a "false" ao ativar de novo', async () => {
      await comPagina('/faq', 360, (raiz) => {
        expect(cabecalhos(raiz).length).toBeGreaterThanOrEqual(4);
        const b = cabecalhos(raiz)[0] || document.createElement('button');
        b.click();
        expect(b.getAttribute('aria-expanded')).toBe('true');
        b.click();
        expect(b.getAttribute('aria-expanded')).toBe('false');
      });
    });

    it('CA-8: cada cabeçalho recebe foco (tabIndex >= 0) com contorno visível', async () => {
      await comPagina('/faq', 360, (raiz) => {
        const bs = cabecalhos(raiz);
        expect(bs.length).toBeGreaterThanOrEqual(4);
        bs.forEach((b) => {
          expect(b.tabIndex).toBeGreaterThanOrEqual(0);
          b.focus();
          expect(document.activeElement).toBe(b);
          const est = getComputedStyle(b);
          expect(est.outlineStyle).not.toBe('none');
          expect(parseFloat(est.outlineWidth)).toBeGreaterThanOrEqual(2);
        });
      });
    });

    it('CA-9: painel fechado fica oculto (fora do Tab e do leitor de tela) e o aberto mostra a resposta', async () => {
      await comPagina('/faq', 360, (raiz) => {
        const bs = cabecalhos(raiz);
        expect(bs.length).toBeGreaterThanOrEqual(4);
        if (bs.length < 2) return;
        bs.forEach((b) => expect(oculto(painelDe(b) as HTMLElement)).toBe(true));
        bs[1].click();
        const aberto = painelDe(bs[1]) as HTMLElement;
        expect(oculto(aberto)).toBe(false);
        expect(norm(aberto.textContent).length).toBeGreaterThan(10);
        expect(oculto(painelDe(bs[0]) as HTMLElement)).toBe(true);
        bs[1].click();
        expect(oculto(aberto)).toBe(true);
      });
    });
  });

  describe('Regras comuns às três páginas', () => {
    PAGINAS.forEach((rota) => {
      it('CA-5: toda img de ' + rota + ' tem alt descritivo (não vazio, não nome de arquivo)', async () => {
        await comPagina(rota, 360, (raiz) => {
          Array.from(raiz.querySelectorAll('img')).forEach((i) => {
            const alt = norm(i.getAttribute('alt'));
            expect(alt.length).toBeGreaterThanOrEqual(8);
            expect(alt).not.toMatch(/\.(jpe?g|png|webp|avif|svg)$/i);
          });
        });
      });

      it('CA-10: com 360px o documento de ' + rota + ' não rola na horizontal', async () => {
        await comPagina(rota, 360, (raiz, moldura) => {
          expect(norm(raiz.textContent).length).toBeGreaterThan(50);
          expect(moldura.scrollWidth).toBeLessThanOrEqual(360);
          expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(Math.max(360, document.documentElement.clientWidth));
        });
      });

      it('CA-12: ' + rota + ' abre com conteúdo e sem console.error', async () => {
        const erro = spyOn(console, 'error');
        await comPagina(rota, 360, (raiz) => {
          expect(TestBed.inject(Router).url).toBe(rota);
          expect(raiz.querySelectorAll('h1, h2').length).toBeGreaterThan(0);
        });
        expect(erro).not.toHaveBeenCalled();
      });

      it('CA-13: todo elemento interativo de ' + rota + ' entra na ordem do Tab (sem tabindex positivo) com foco visível', async () => {
        await comPagina(rota, 360, (raiz) => {
          expect(norm(raiz.textContent).length).toBeGreaterThan(50);
          const alvos = Array.from(raiz.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, [tabindex]'));
          alvos.forEach((e) => {
            expect(e.tabIndex).toBeGreaterThanOrEqual(0);
            expect(e.getAttribute('tabindex') || '0').not.toMatch(/^[1-9]/);
            e.focus();
            expect(document.activeElement).toBe(e);
            const est = getComputedStyle(e);
            expect(est.outlineStyle).not.toBe('none');
            expect(parseFloat(est.outlineWidth)).toBeGreaterThanOrEqual(2);
          });
        });
      });
    });
  });

  describe('CA-11: lint de tokens nos estilos novos', () => {
    ['features/depoimentos', 'features/faq', 'shared/components/estrelas', 'shared/components/accordion'].forEach((pasta) => {
      it('CA-11: ' + pasta + ' tem estilos sem cor, fonte ou espaçamento literais', () => {
        const arquivos = scssCtx.keys().filter((k) => k.indexOf(pasta + '/') >= 0);
        expect(arquivos.length).toBeGreaterThan(0);
        arquivos.forEach((k) => {
          const c = texto(scssCtx(k))
            .replace(/\/\*[\s\S]*?\*\//g, '')
            .replace(/\/\/.*$/gm, '');
          expect(/#[0-9a-fA-F]{3,8}\b/.test(c)).toBe(false);
          expect(/(margin|padding|gap)[a-z-]*\s*:[^;{}]*\d(px|rem|em)\b/.test(c)).toBe(false);
          expect(/font-(family|size)\s*:\s*(?!\s*(\$|var\())[^;]+;/.test(c)).toBe(false);
          expect(/outline(-width)?\s*:[^;}]*\d(px|rem|em)\b/.test(c)).toBe(false);
        });
      });
    });
  });
});
