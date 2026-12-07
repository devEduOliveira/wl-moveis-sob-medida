// Mostruário (somente MDF): carrosséis de padrões e de puxadores, ferragens por categoria.
import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { luminanciaHex } from './app/features/mostruario/amostra-mdf/amostra-mdf.component';
import { FERRAGENS, GRUPOS_MDF, PADROES_MDF, PUXADORES } from './app/features/mostruario/mostruario.conteudo';
import { MostruarioModule } from './app/features/mostruario/mostruario.module';
import { agruparPadroes, MostruarioPaginaComponent } from './app/features/mostruario/mostruario-pagina/mostruario-pagina.component';

const FABRICANTES = ['Duratex', 'Arauco', 'Guararapes', 'Berneck', 'Eucatex'];

describe('Mostruário: conteúdo', () => {
  it('tem pelo menos 30 padrões de MDF, em unicolores, madeirados e texturas/especiais', () => {
    expect(PADROES_MDF.length).toBeGreaterThanOrEqual(30);
    expect(GRUPOS_MDF.map((g) => g.id)).toEqual(['unicolores', 'madeirados', 'texturas']);
    GRUPOS_MDF.forEach((g) => expect(PADROES_MDF.filter((p) => p.grupo === g.id).length).toBeGreaterThanOrEqual(8));
  });

  it('cada padrão tem nome, fabricante conhecido, cor hex e descrição, sem repetir nome+fabricante', () => {
    PADROES_MDF.forEach((p) => {
      expect(p.nome.trim()).not.toBe('');
      expect(FABRICANTES).toContain(p.fabricante);
      expect(p.cor).toMatch(/^#[0-9A-Fa-f]{6}$/);
      expect(p.descricao.trim().length).toBeGreaterThan(10);
    });
    const chaves = PADROES_MDF.map((p) => p.fabricante + '|' + p.nome);
    expect(new Set(chaves).size).toBe(chaves.length);
  });

  it('usa os cinco fabricantes pedidos', () => {
    FABRICANTES.forEach((f) => expect(PADROES_MDF.some((p) => p.fabricante === f)).toBe(true));
  });

  it('tem pelo menos 15 puxadores, cobrindo perfil, cava, gola, ponto, alça, embutido e tic-tac, com material e acabamento', () => {
    expect(PUXADORES.length).toBeGreaterThanOrEqual(15);
    ['perfil', 'cava', 'gola', 'ponto', 'alca', 'embutido', 'tic-tac'].forEach((t) => expect(PUXADORES.some((p) => p.tipo === t)).toBe(true));
    PUXADORES.forEach((p) => {
      expect(p.material.trim()).not.toBe('');
      expect(p.acabamento.trim()).not.toBe('');
    });
  });

  it('as ferragens trazem as categorias e variações pedidas, cada uma com descrição de uma linha', () => {
    const nomes = (id: string) => (FERRAGENS.find((c) => c.id === id) as { itens: { nome: string }[] }).itens.map((i) => i.nome);
    expect(FERRAGENS.map((c) => c.titulo)).toEqual(['Dobradiças', 'Corrediças', 'Outros']);
    expect(nomes('dobradicas').length).toBe(7);
    expect(nomes('corredicas').length).toBe(6);
    expect(nomes('outros').length).toBe(5);
    ['Dobradiça reta', 'Dobradiça curva', 'Dobradiça supercurva', 'Dobradiça 165°'].forEach((n) => expect(nomes('dobradicas')).toContain(n));
    expect(nomes('corredicas')).toContain('Tandembox');
    expect(nomes('outros')).toContain('Pistão a gás');
    FERRAGENS.forEach((c) => c.itens.forEach((i) => expect(i.descricao.trim().length).toBeGreaterThan(10)));
  });

  it('agruparPadroes separa pelo grupo e mantém a ordem', () => {
    const g = agruparPadroes(GRUPOS_MDF, PADROES_MDF);
    expect(g.reduce((t, x) => t + x.padroes.length, 0)).toBe(PADROES_MDF.length);
    g.forEach((x) => x.padroes.forEach((p) => expect(p.grupo).toBe(x.id)));
  });

  it('luminanciaHex: preto 0, branco 1 e entrada inválida conta como clara', () => {
    expect(luminanciaHex('#000000')).toBe(0);
    expect(luminanciaHex('#FFFFFF')).toBeCloseTo(1, 5);
    expect(luminanciaHex('xyz')).toBe(1);
  });
});

describe('Mostruário: página', () => {
  function montar() {
    TestBed.configureTestingModule({ imports: [MostruarioModule, RouterTestingModule] });
    const f = TestBed.createComponent(MostruarioPaginaComponent);
    f.detectChanges();
    const el = f.nativeElement as HTMLElement;
    const clicar = (seletor: string, texto: string) => {
      const alvo = Array.from(el.querySelectorAll<HTMLElement>(seletor)).find((b) => (b.textContent || '').trim() === texto);
      (alvo as HTMLElement).click();
      f.detectChanges();
    };
    return { f, el, clicar };
  }

  const palco = (el: HTMLElement) => (el.querySelector('[data-teste=carrossel-palco]') as HTMLElement).textContent || '';

  it('mostra um h1 e as três abas, começando em MDF / Unicolores com um carrossel só', () => {
    const { el } = montar();
    expect(el.querySelectorAll('h1').length).toBe(1);
    const abas = Array.from(el.querySelectorAll('[role=tab]'));
    expect(abas.map((a) => (a.textContent || '').trim())).toEqual(['MDF', 'Puxadores', 'Ferragens']);
    expect(abas.map((a) => a.getAttribute('aria-selected'))).toEqual(['true', 'false', 'false']);
    expect(Array.from(el.querySelectorAll('.segmento')).map((b) => (b.textContent || '').trim())).toEqual(['Unicolores', 'Madeirados', 'Especiais']);
    expect(el.querySelectorAll('app-carrossel-foco').length).toBe(1);
    expect(el.querySelector('[data-teste=grupo-unicolores]')).not.toBeNull();
  });

  it('afirma que a marcenaria trabalha só com MDF', () => {
    expect((montar().el.textContent || '').toLowerCase()).toContain('somente com mdf');
  });

  it('um item por padrão em cada família, com nome e fabricante', () => {
    const { el, clicar } = montar();
    [
      ['Unicolores', 'unicolores'],
      ['Madeirados', 'madeirados'],
      ['Especiais', 'texturas'],
    ].forEach(([rotulo, id]) => {
      clicar('.segmento', rotulo);
      const padroes = PADROES_MDF.filter((p) => p.grupo === id);
      const itens = el.querySelectorAll(`[data-teste="grupo-${id}"] li.item`);
      expect(itens.length).toBe(padroes.length);
      expect(itens[0].textContent || '').toContain(padroes[0].nome);
      expect(itens[0].textContent || '').toContain(padroes[0].fabricante);
    });
  });

  it('o palco mostra nome, fabricante e categoria do item em foco', () => {
    const { f, el } = montar();
    (el.querySelectorAll('li.item')[0] as HTMLElement).click();
    f.detectChanges();
    const primeiro = PADROES_MDF.filter((p) => p.grupo === 'unicolores')[0];
    const categoria = GRUPOS_MDF[0].titulo;
    [primeiro.nome, primeiro.fabricante, categoria].forEach((texto) => expect(palco(el)).toContain(texto));
  });

  it('a aba Puxadores usa o mesmo carrossel, com um item por modelo', () => {
    const { el, clicar } = montar();
    clicar('[role=tab]', 'Puxadores');
    expect(el.querySelectorAll('app-carrossel-foco').length).toBe(1);
    expect(el.querySelectorAll('[data-teste="grupo-puxadores"] li.item').length).toBe(PUXADORES.length);
    expect(el.querySelector('[data-teste=carrossel-palco]')).not.toBeNull();
  });

  it('a aba Ferragens lista as três categorias, sem carrossel', () => {
    const { el, clicar } = montar();
    clicar('[role=tab]', 'Ferragens');
    expect(el.querySelectorAll('app-carrossel-foco').length).toBe(0);
    expect(el.querySelectorAll('[data-teste^="ferragens-"]').length).toBe(3);
    expect(el.querySelectorAll('.ferragem').length).toBe(FERRAGENS.reduce((total, c) => total + c.itens.length, 0));
  });

  it('as setas do teclado trocam de aba', () => {
    const { f, el } = montar();
    const lista = el.querySelector('[role=tablist]') as HTMLElement;
    lista.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true }));
    f.detectChanges();
    expect((el.querySelector('[role=tab][aria-selected=true]') as HTMLElement).textContent?.trim()).toBe('Ferragens');
  });
});
