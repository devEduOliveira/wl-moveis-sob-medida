import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { DEPOIMENTOS } from '../inicio-pagina/inicio.conteudo';
import { InicioModule } from '../inicio.module';
import { CarrosselDepoimentosComponent, TEMPO_DEPOIMENTO } from './carrossel-depoimentos.component';

describe('CarrosselDepoimentosComponent', () => {
  let f: ComponentFixture<CarrosselDepoimentosComponent>;
  let el: HTMLElement;

  beforeEach(() => jasmine.clock().install());
  afterEach(() => {
    f.destroy();
    jasmine.clock().uninstall();
  });

  function montar(automatico = true): void {
    TestBed.configureTestingModule({ imports: [InicioModule, RouterTestingModule] });
    f = TestBed.createComponent(CarrosselDepoimentosComponent);
    f.componentInstance.automatico = automatico;
    f.componentInstance.depoimentos = DEPOIMENTOS;
    el = f.nativeElement;
    f.detectChanges();
  }

  const visiveis = () =>
    Array.from(el.querySelectorAll('.depoimento'))
      .map((d, i) => (d.getAttribute('aria-hidden') ? -1 : i))
      .filter((i) => i >= 0);
  const pontos = () => Array.from(el.querySelectorAll<HTMLButtonElement>('.ponto'));
  const passar = (ms: number) => {
    jasmine.clock().tick(ms);
    f.detectChanges();
  };

  it('mostra um depoimento por vez, com estrelas, nome e ambiente, e uma bolinha por depoimento', () => {
    montar();
    expect(visiveis()).toEqual([0]);
    expect(pontos().length).toBe(DEPOIMENTOS.length);
    const ativo = el.querySelector('.depoimento--ativo') as HTMLElement;
    expect(ativo.textContent).toContain(DEPOIMENTOS[0].autor);
    expect(ativo.textContent).toContain(DEPOIMENTOS[0].detalhe);
    expect(ativo.querySelector('[role=img]')?.getAttribute('aria-label')).toBe('Nota 5 de 5');
  });

  it('troca sozinho, em ciclo', () => {
    montar();
    DEPOIMENTOS.forEach((_, i) => {
      passar(TEMPO_DEPOIMENTO);
      expect(visiveis()).toEqual([(i + 1) % DEPOIMENTOS.length]);
    });
  });

  it('a bolinha leva ao depoimento; o mouse em cima pausa', () => {
    montar();
    pontos()[2].click();
    f.detectChanges();
    expect(visiveis()).toEqual([2]);
    expect(pontos()[2].getAttribute('aria-current')).toBe('true');
    (el.querySelector('.depoimentos') as HTMLElement).dispatchEvent(new MouseEvent('mouseenter'));
    passar(TEMPO_DEPOIMENTO * 2);
    expect(visiveis()).toEqual([2]);
  });

  it('com "reduzir movimento" não troca sozinho', () => {
    montar(false);
    passar(TEMPO_DEPOIMENTO * 2);
    expect(visiveis()).toEqual([0]);
  });
});
