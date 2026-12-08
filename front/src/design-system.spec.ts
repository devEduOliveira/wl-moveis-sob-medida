// Testes do card "Design system". Lêem tokens/estilos como texto (raw-loader) e renderizam /design-system pela rota real.
// Contrato de marcação assumido (a spec não define seletores): cada peça exibida em /design-system carrega
// `data-teste="<nome>"`. Nomes: botao-{primario|secundario|link}-{p|m|g}, campo-input, campo-textarea, campo-select,
// campo-checkbox, campo-upload, campo-rotulo, campo-ajuda, campo-erro, card-projeto, card-material, card-depoimento,
// badge-ambiente, chip-filtro, header, menu-hamburguer, menu, footer, secao-padrao, secao-alternada, aviso-contraste.
// Premissa: tokens ficam em src/styles/_tokens.scss (arquivo que já existe; a pergunta 1 da spec está em aberto),
// aceitando também tokens.scss. Tokens são custom properties CSS (`--nome: valor`) com o valor literal no arquivo.
// Não automatizável aqui: CA-12 "chunk separado" no build (só `ng build` mostra); testamos a rota lazy (loadChildren)
// e que nenhum módulo eager importa o módulo da página.
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { AppRoutingModule } from './app/app-routing.module';

declare const require: {
  context(path: string, deep?: boolean, filter?: RegExp): { keys(): string[]; <T>(id: string): T };
};

const srcTexto = require.context('!!raw-loader!./app', true, /\.(ts|html|scss)$/);
const stylesTexto = require.context('!!raw-loader!./styles', true, /\.scss$/);
const raizTexto = require.context('!!raw-loader!../', false, /^\.\/(routes\.txt)$/);

function texto(m: any): string {
  return typeof m === 'string' ? m : m && typeof m.default === 'string' ? m.default : '';
}
const semComentario = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

function tokens(): string {
  const k = stylesTexto.keys().find((x) => x === './_tokens.scss' || x === './tokens.scss');
  return k ? semComentario(texto(stylesTexto(k))) : '';
}
/** Cores vêm do mapa de temas, então são lidas do CSS compilado (:root); os demais tokens, do arquivo. */
function tokenValor(nome: string): string | null {
  if (/^--cor-/.test(nome)) {
    return getComputedStyle(document.documentElement).getPropertyValue(nome).trim() || null;
  }
  const m = new RegExp('(?:^|[\\s;{])' + nome.replace(/[-]/g, '\\-') + '\\s*:\\s*([^;]+);', 'i').exec(tokens());
  return m ? m[1].trim() : null;
}
function arquivosScss(): Array<[string, string]> {
  const l: Array<[string, string]> = [];
  stylesTexto.keys().forEach((k) => l.push(['styles/' + k, semComentario(texto(stylesTexto(k)))]));
  srcTexto
    .keys()
    .filter((k) => /\.scss$/.test(k))
    .forEach((k) => l.push(['app/' + k, semComentario(texto(srcTexto(k)))]));
  return l;
}
function scssForaDosTokens(): Array<[string, string]> {
  return arquivosScss().filter(([n]) => !/(^|\/)_?tokens\.scss$/.test(n));
}
function todoScss(): string {
  return arquivosScss()
    .map(([, c]) => c)
    .join('\n');
}
/** Blocos `seletor { corpo }` (sem aninhamento profundo) cujo seletor casa com `re`. */
function blocos(css: string, re: RegExp): string[] {
  const r: string[] = [];
  const rx = /([^{}]+)\{([^{}]*)\}/g;
  let m: RegExpExecArray | null;
  while ((m = rx.exec(css))) {
    if (re.test(m[1])) r.push(m[2]);
  }
  return r;
}

@Component({ selector: 'app-host-ds-teste', template: '<router-outlet></router-outlet>' })
class HostComponent {}

async function comPagina(largura: number, fn: (raiz: HTMLElement, moldura: HTMLElement) => void | Promise<void>, rota = '/design-system') {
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
    await fn(fixture.nativeElement as HTMLElement, moldura);
  } finally {
    document.body.removeChild(moldura);
  }
}
const q = (r: HTMLElement, nome: string) => r.querySelector('[data-teste="' + nome + '"]') as HTMLElement | null;

describe('Design system', () => {
  describe('CA-1: tokens de cor com valores exatos', () => {
    const cores: Array<[string, string]> = [
      ['--cor-fundo', '#F7F4EF'],
      ['--cor-fundo-alt', '#EDE6DC'],
      ['--cor-texto', '#1E1A17'],
      ['--cor-texto-sec', '#6B625A'],
      ['--cor-marca', '#3B2A20'],
      ['--cor-destaque', '#B08D57'],
      ['--cor-destaque-hover', '#967544'],
      ['--cor-borda', '#D9D0C3'],
    ];
    cores.forEach(([nome, valor]) => {
      it('CA-1: ' + nome + ' vale ' + valor, () => {
        const v = tokenValor(nome);
        expect(v === null ? null : v.toUpperCase()).toBe(valor);
      });
    });
  });

  describe('CA-2: demais tokens', () => {
    it('CA-2: há token de fonte para títulos (Playfair Display) e para texto (Manrope)', () => {
      expect(tokens()).toMatch(/--fonte[\w-]*\s*:[^;]*Playfair Display/i);
      expect(tokens()).toMatch(/--fonte[\w-]*\s*:[^;]*\bManrope\b/);
    });

    for (let i = 1; i <= 8; i++) {
      it('CA-2: --esp-' + i + ' está definido com valor de comprimento', () => {
        expect(tokenValor('--esp-' + i) || '').toMatch(/^\d*\.?\d+(px|rem|em)$/);
      });
    }

    it('CA-2: não existe --esp-9 (a escala vai de 1 a 8)', () => {
      expect(tokenValor('--esp-1')).not.toBeNull();
      expect(tokenValor('--esp-9')).toBeNull();
    });

    it('CA-2: o raio fica entre 2px e 4px', () => {
      const m = /--raio[\w-]*\s*:\s*(\d+(?:\.\d+)?)px\s*;/.exec(tokens());
      expect(m).not.toBeNull();
      const px = m ? parseFloat(m[1]) : -1;
      expect(px).toBeGreaterThanOrEqual(2);
      expect(px).toBeLessThanOrEqual(4);
    });

    it('CA-2: há breakpoints documentados em px', () => {
      const bps = tokens().match(/(--bp[\w-]*|--breakpoint[\w-]*|\$bp[\w-]*|\$breakpoint[\w-]*)\s*:\s*\d+px/g) || [];
      expect(bps.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('CA-3: escala fluida com clamp()', () => {
    const base = () => {
      const k = stylesTexto.keys().find((x) => x === './_base.scss' || x === './base.scss');
      return k ? semComentario(texto(stylesTexto(k))) : '';
    };
    function tamanho(seletor: RegExp): string {
      const css = base();
      const bl = blocos(css, seletor)
        .map((b) => /font-size\s*:\s*([^;]+)/.exec(b))
        .filter((m) => !!m);
      if (!bl.length) return '';
      const v = (bl[0] as RegExpExecArray)[1].trim();
      const ref = /var\(\s*(--[\w-]+)/.exec(v);
      return ref ? tokenValor(ref[1]) || '' : v;
    }
    [
      ['h1', /(^|[\s,])h1\s*(,|$)/],
      ['h2', /(^|[\s,])h2\s*(,|$)/],
      ['h3', /(^|[\s,])h3\s*(,|$)/],
      ['h4', /(^|[\s,])h4\s*(,|$)/],
      ['corpo (body)', /(^|[\s,])body\s*(,|$)/],
      ['small', /(^|[\s,])small\s*(,|$)/],
      ['legenda', /legenda/],
    ].forEach(([nome, re]) => {
      it('CA-3: ' + nome + ' usa clamp() no font-size', () => {
        expect(tamanho(re as RegExp)).toMatch(/^clamp\(.+\)$/);
      });
    });
  });

  describe('CA-4 e CA-5: dourado e botão primário', () => {
    it('CA-4: nenhum `color` de texto usa --cor-destaque (hover incluso) e o token existe', () => {
      expect(tokenValor('--cor-destaque')).not.toBeNull();
      const achados = arquivosScss()
        .filter(([n]) => !/tokens\.scss$/.test(n))
        .filter(([, c]) => /(^|[^-\w])color\s*:[^;}]*cor-destaque/.test(c))
        .map(([n]) => n);
      expect(achados).toEqual([]);
    });

    it('CA-5: o CSS do botão primário usa background --cor-destaque e color --cor-sobre-destaque', () => {
      const corpo = blocos(todoScss(), /primari/).join('\n');
      expect(corpo).toMatch(/background(-color)?\s*:\s*(var\(--cor-destaque\)|\$cor-destaque)\s*[;}]?/);
      expect(corpo).toMatch(/(^|[^-\w])color\s*:\s*(var\(--cor-sobre-destaque\)|\$cor-sobre-destaque)\s*[;}]?/);
    });

    it('CA-5: renderizado, o botão primário M tem fundo #B08D57 e texto #1E1A17', async () => {
      await comPagina(800, (r) => {
        const b = q(r, 'botao-primario-m') as HTMLElement;
        expect(b).not.toBeNull();
        const cs = getComputedStyle(b);
        expect(cs.backgroundColor).toBe('rgb(176, 141, 87)');
        expect(cs.color).toBe('rgb(30, 26, 23)');
      });
    });
  });

  describe('CA-6: contraste do hover', () => {
    it('CA-6: a página mostra aviso com a razão medida (4.05:1 < 4.5:1) do #967544 contra #1E1A17', async () => {
      await comPagina(800, (r) => {
        const a = q(r, 'aviso-contraste');
        expect(a).not.toBeNull();
        expect((a as HTMLElement).textContent).toMatch(/4[.,]05\s*:\s*1/);
        expect((a as HTMLElement).textContent).toContain('#967544');
      });
    });

    it('CA-6: nenhum estado :hover aumenta o font-size do botão', () => {
      const css = todoScss();
      expect(blocos(css, /primari/).length).toBeGreaterThan(0);
      const hover = blocos(css, /(botao|btn|button)[^{]*:hover/);
      expect(hover.length).toBeGreaterThan(0);
      hover.forEach((b) => expect(b).not.toMatch(/font-size/));
    });
  });

  describe('CA-7: botões em P, M e G', () => {
    const tipos = ['primario', 'secundario', 'link'];
    const tams = ['p', 'm', 'g'];
    tipos.forEach((t) =>
      tams.forEach((s) => {
        it('CA-7: renderiza botao-' + t + '-' + s, async () => {
          await comPagina(800, (r) => {
            const e = q(r, 'botao-' + t + '-' + s);
            expect(e).not.toBeNull();
            expect((e as HTMLElement).textContent?.trim().length).toBeGreaterThan(0);
          });
        });
      })
    );

    it('CA-7: a altura cresce de P para M e para G no primário', async () => {
      await comPagina(800, (r) => {
        const h = (s: string) => (q(r, 'botao-primario-' + s) as HTMLElement).getBoundingClientRect().height;
        expect(h('p')).toBeLessThan(h('m'));
        expect(h('m')).toBeLessThan(h('g'));
      });
    });
  });

  describe('CA-8: campos de formulário', () => {
    const campos: Array<[string, string]> = [
      ['campo-input', 'input'],
      ['campo-textarea', 'textarea'],
      ['campo-select', 'select'],
      ['campo-checkbox', 'input[type="checkbox"]'],
      ['campo-upload', 'input[type="file"]'],
      ['campo-rotulo', 'label'],
    ];
    campos.forEach(([nome, sel]) =>
      it('CA-8: renderiza ' + nome, async () => {
        await comPagina(800, (r) => {
          const e = q(r, nome) as HTMLElement;
          expect(e).not.toBeNull();
          expect(e.matches(sel)).toBe(true);
        });
      })
    );

    it('CA-8: renderiza texto de ajuda e mensagem de erro com texto', async () => {
      await comPagina(800, (r) => {
        expect((q(r, 'campo-ajuda')?.textContent || '').trim().length).toBeGreaterThan(0);
        expect((q(r, 'campo-erro')?.textContent || '').trim().length).toBeGreaterThan(0);
      });
    });
  });

  describe('CA-9: cards, badge e chips', () => {
    ['card-projeto', 'card-material', 'card-depoimento', 'badge-ambiente'].forEach((n) =>
      it('CA-9: renderiza ' + n + ' com conteúdo', async () => {
        await comPagina(800, (r) => {
          const e = q(r, n);
          expect(e).not.toBeNull();
          expect((e as HTMLElement).textContent?.trim().length).toBeGreaterThan(0);
        });
      })
    );

    it('CA-9: renderiza pelo menos dois chips de filtro', async () => {
      await comPagina(800, (r) => {
        expect(r.querySelectorAll('[data-teste="chip-filtro"]').length).toBeGreaterThanOrEqual(2);
      });
    });
  });

  describe('CA-10: header, footer e seções', () => {
    it('CA-10: o botão hambúrguer é um <button> visível e fechado inicialmente', async () => {
      await comPagina(360, (r) => {
        const b = q(r, 'menu-hamburguer') as HTMLElement;
        expect(b).not.toBeNull();
        expect(b.tagName).toBe('BUTTON');
        expect(b.getBoundingClientRect().width).toBeGreaterThan(0);
        expect(b.getAttribute('aria-expanded')).toBe('false');
      });
    });

    it('CA-10: clicar abre e clicar de novo fecha o menu', async () => {
      await comPagina(360, async (r) => {
        const b = q(r, 'menu-hamburguer') as HTMLElement;
        b.click();
        await new Promise((res) => setTimeout(res, 0));
        expect(b.getAttribute('aria-expanded')).toBe('true');
        expect(q(r, 'menu')).not.toBeNull();
        b.click();
        await new Promise((res) => setTimeout(res, 0));
        expect(b.getAttribute('aria-expanded')).toBe('false');
      });
    });

    it('CA-10: Esc no teclado fecha o menu aberto', async () => {
      await comPagina(360, async (r) => {
        const b = q(r, 'menu-hamburguer') as HTMLElement;
        b.click();
        await new Promise((res) => setTimeout(res, 0));
        expect(b.getAttribute('aria-expanded')).toBe('true');
        b.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        await new Promise((res) => setTimeout(res, 0));
        expect(b.getAttribute('aria-expanded')).toBe('false');
      });
    });

    it('CA-10: o header sólido usa o --cor-fundo translúcido e o footer o --cor-marca (#3B2A20)', async () => {
      await comPagina(800, (r) => {
        const barra = (q(r, 'header') as HTMLElement).querySelector('.cabecalho') || (q(r, 'header') as HTMLElement);
        expect(getComputedStyle(barra, '::before').backgroundColor).toBe('rgba(247, 244, 239, 0.94)');
        expect(getComputedStyle(q(r, 'footer') as HTMLElement).backgroundColor).toBe('rgb(59, 42, 32)');
      });
    });

    it('CA-10: seção padrão usa --cor-fundo e a alternada usa --cor-fundo-alt (#EDE6DC)', async () => {
      await comPagina(800, (r) => {
        expect(getComputedStyle(q(r, 'secao-padrao') as HTMLElement).backgroundColor).toBe('rgb(247, 244, 239)');
        expect(getComputedStyle(q(r, 'secao-alternada') as HTMLElement).backgroundColor).toBe('rgb(237, 230, 220)');
      });
    });
  });

  describe('CA-11: estados hover, foco, disabled e erro', () => {
    it('CA-11: o CSS define :hover, :focus-visible, disabled e erro', () => {
      const css = todoScss();
      expect(css).toMatch(/:hover/);
      expect(css).toMatch(/:focus-visible/);
      expect(css).toMatch(/(:disabled|\[disabled\]|\.disabled|\.desabilitado)/);
      expect(css).toMatch(/(\.erro|\.error|\[aria-invalid|--erro|:invalid)/);
    });

    ['botao-primario-m', 'botao-secundario-m', 'botao-link-m', 'campo-input', 'campo-select', 'menu-hamburguer'].forEach((n) =>
      it('CA-11: ' + n + ' focado mostra outline visível', async () => {
        await comPagina(800, (r) => {
          const e = q(r, n) as HTMLElement;
          expect(e).not.toBeNull();
          e.focus();
          expect(document.activeElement).toBe(e);
          const cs = getComputedStyle(e);
          expect(cs.outlineStyle).not.toBe('none');
          expect(parseFloat(cs.outlineWidth)).toBeGreaterThan(0);
        });
      })
    );

    it('CA-11: um campo em erro (aria-invalid) mantém o outline ao receber foco', async () => {
      await comPagina(800, (r) => {
        const e = r.querySelector('[aria-invalid="true"]') as HTMLElement;
        expect(e).not.toBeNull();
        e.focus();
        const cs = getComputedStyle(e);
        expect(cs.outlineStyle).not.toBe('none');
        expect(parseFloat(cs.outlineWidth)).toBeGreaterThan(0);
      });
    });

    it('CA-11: botão desabilitado exibido na página está disabled', async () => {
      await comPagina(800, (r) => {
        const e = r.querySelector('button[disabled]') as HTMLButtonElement;
        expect(e).not.toBeNull();
        expect(e.disabled).toBe(true);
      });
    });
  });

  describe('CA-12: SharedModule e lazy loading', () => {
    it('CA-12: o SharedModule declara/exporta os componentes novos (botão, campo, cards, badge, chip, header, footer, seção)', () => {
      const t = texto(srcTexto('./shared/shared.module.ts'));
      const imports = t.match(/from\s+'\.\/components\/[^']+'/g) || [];
      expect(imports.length).toBeGreaterThanOrEqual(9);
    });

    it('CA-12: /design-system é rota lazy (loadChildren)', async () => {
      TestBed.configureTestingModule({ declarations: [HostComponent], imports: [AppRoutingModule, RouterTestingModule] });
      const rota = TestBed.inject(Router).config.find((r) => r.path === 'design-system');
      expect(rota).toBeDefined();
      expect(!!(rota && rota.loadChildren)).toBe(true);
    });

    it('CA-12: o módulo da página importa o SharedModule e nenhum módulo eager importa a página', () => {
      const chaves = srcTexto.keys();
      const mod = chaves.find((k) => /features\/design-system\/design-system\.module\.ts$/.test(k));
      expect(mod).toBeDefined();
      expect(texto(srcTexto(mod as string))).toContain('SharedModule');
      expect(texto(srcTexto('./app.module.ts'))).not.toContain('design-system');
      expect(texto(srcTexto('./shared/shared.module.ts'))).not.toContain('design-system');
    });
  });

  describe('CA-13: noindex e sitemap', () => {
    it('CA-13: /design-system define <meta name="robots" content="noindex">', async () => {
      await comPagina(800, () => {
        const m = document.head.querySelector('meta[name="robots"]') as HTMLMetaElement;
        expect(m).not.toBeNull();
        expect(m.getAttribute('content')).toBe('noindex');
      });
    });

    it('CA-13: /design-system existe como rota mas não consta em routes.txt (prerender/sitemap)', () => {
      TestBed.configureTestingModule({ declarations: [HostComponent], imports: [AppRoutingModule, RouterTestingModule] });
      expect(TestBed.inject(Router).config.some((r) => r.path === 'design-system')).toBe(true);
      expect(texto(raizTexto('./routes.txt'))).not.toContain('design-system');
    });
  });

  describe('CA-14: lint de tokens (outline e font-weight)', () => {
    it('CA-14: nenhum outline com comprimento literal fora dos tokens', () => {
      const achados = scssForaDosTokens()
        .filter(([, c]) => /outline(-width)?\s*:[^;}]*\d(px|rem|em)\b/.test(c))
        .map(([n]) => n);
      expect(achados).toEqual([]);
    });

    it('CA-14: nenhum font-weight literal fora dos tokens', () => {
      const achados = scssForaDosTokens()
        .filter(([, c]) => /font-weight\s*:\s*(\d+|bold|bolder|lighter|normal)\s*[;}]/.test(c))
        .map(([n]) => n);
      expect(achados).toEqual([]);
    });

    // CA-9: o lint de tokens do Card 1 varre todo src/app, inclusive a home
    it('CA-14: o código entregue não tem cor hex, font-family/size ou margin/padding/gap literais fora dos tokens', () => {
      expect(tokenValor('--cor-destaque')).not.toBeNull(); // só vale com o design system entregue
      const f = scssForaDosTokens();
      const hex = f.filter(([, c]) => /#[0-9a-fA-F]{3,8}\b/.test(c)).map(([n]) => n);
      const esp = f.filter(([, c]) => /(margin|padding|gap)[a-z-]*\s*:[^;{}]*\d(px|rem|em)\b/.test(c)).map(([n]) => n);
      const fonte = f.filter(([, c]) => /font-(family|size)\s*:\s*(?!\s*(\$|var\())[^;]+;/.test(c)).map(([n]) => n);
      expect(hex).toEqual([]);
      expect(esp).toEqual([]);
      expect(fonte).toEqual([]);
    });
  });

  describe('CA-15: 360px sem rolagem horizontal', () => {
    it('CA-15: /design-system renderizado com conteúdo cabe em 360px', async () => {
      await comPagina(360, (r, moldura) => {
        expect(r.querySelectorAll('button, a').length).toBeGreaterThanOrEqual(9);
        expect(q(r, 'card-projeto')).not.toBeNull();
        expect(moldura.scrollWidth).toBeLessThanOrEqual(360);
      });
    });
  });

  describe('CA-16: imagens com alt', () => {
    it('CA-16: há imagens em /design-system e todas têm alt', async () => {
      await comPagina(800, (r) => {
        const imgs = Array.from(r.querySelectorAll('img'));
        expect(imgs.length).toBeGreaterThan(0);
        const sem = imgs.filter((i) => !i.hasAttribute('alt') || (i.getAttribute('alt') || '').trim() === '');
        expect(sem.length).toBe(0);
      });
    });
  });
});
