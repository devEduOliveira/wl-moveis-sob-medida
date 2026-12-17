import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { AMBIENTES_VITRINE } from '../inicio-pagina/inicio.conteudo';
import { InicioModule } from '../inicio.module';
import { TEMPO_AMBIENTE, VitrineAmbientesComponent } from './vitrine-ambientes.component';

describe('VitrineAmbientesComponent', () => {
  let f: ComponentFixture<VitrineAmbientesComponent>;
  let el: HTMLElement;
  let c: VitrineAmbientesComponent;

  function montar(automatico = true): void {
    TestBed.configureTestingModule({ imports: [InicioModule, RouterTestingModule] });
    f = TestBed.createComponent(VitrineAmbientesComponent);
    c = f.componentInstance;
    c.automatico = automatico;
    c.ambientes = AMBIENTES_VITRINE;
    el = f.nativeElement;
    f.detectChanges();
  }

  const itens = () => Array.from(el.querySelectorAll<HTMLElement>('.vitrine__item'));
  const ativos = () =>
    itens()
      .map((li, i) => (li.classList.contains('vitrine__item--ativo') ? i : -1))
      .filter((i) => i >= 0);
  const disparar = (alvo: Element, tipo: string) => {
    alvo.dispatchEvent(new Event(tipo, { bubbles: true }));
    f.detectChanges();
  };
  const passar = (ms = TEMPO_AMBIENTE) => {
    tick(ms);
    f.detectChanges();
  };
  const indicador = () => el.querySelector<HTMLElement>('.vitrine__indicador') as HTMLElement;

  it('mostra uma foto por ambiente, um só indicador no primeiro item e nenhuma marca de tempo', fakeAsync(() => {
    montar();
    expect(el.querySelectorAll('.vitrine__foto').length).toBe(AMBIENTES_VITRINE.length);
    expect(el.querySelectorAll('.vitrine__foto--ativa').length).toBe(1);
    expect(ativos()).toEqual([0]);
    expect(el.querySelectorAll('.vitrine__indicador').length).toBe(1);
    expect(indicador().style.transform).toBe('translateY(0%)');
    expect(el.querySelector('.vitrine__progresso, .vitrine__trilho, progress')).toBeNull();
    f.destroy();
  }));

  it('troca sozinho, movendo o indicador, e volta ao começo no fim', fakeAsync(() => {
    montar();
    AMBIENTES_VITRINE.forEach((_, i) => {
      passar();
      const esperado = (i + 1) % AMBIENTES_VITRINE.length;
      expect(ativos()).toEqual([esperado]);
      expect(indicador().style.transform).toBe(`translateY(${esperado * 100}%)`);
    });
    f.destroy();
  }));

  it('o indicador cobre exatamente o item ativo', () => {
    montar(false);
    document.body.appendChild(el);
    const alturas = itens().map((li) => li.getBoundingClientRect().height);
    // O último tem a borda de baixo (1px a mais).
    expect(Math.max(...alturas) - Math.min(...alturas)).toBeLessThanOrEqual(1);
    expect(Math.abs(indicador().getBoundingClientRect().height - alturas[0])).toBeLessThanOrEqual(1);
    el.remove();
  });

  it('passar o mouse mostra o ambiente e pausa; tirar o mouse retoma', fakeAsync(() => {
    montar();
    disparar(itens()[3], 'mouseenter');
    expect(ativos()).toEqual([3]);
    passar(TEMPO_AMBIENTE * 3);
    expect(ativos()).toEqual([3]);
    disparar(el.querySelector('.vitrine__lista') as Element, 'mouseleave');
    passar();
    expect(ativos()).toEqual([4]);
    f.destroy();
  }));

  it('clicar escolhe o ambiente e encerra a troca automática', fakeAsync(() => {
    montar();
    (itens()[2].querySelector('button') as HTMLButtonElement).click();
    f.detectChanges();
    passar(TEMPO_AMBIENTE * 3);
    expect(ativos()).toEqual([2]);
    f.destroy();
  }));

  it('deslizar a foto troca de ambiente; deslize vertical não', () => {
    montar();
    const toque = (x: number, y: number) => ({ changedTouches: [{ clientX: x, clientY: y }] } as any);
    c.aoTocar(toque(200, 100));
    c.aoSoltarToque(toque(100, 110));
    expect(c.ativo).toBe(1);
    c.aoTocar(toque(100, 100));
    c.aoSoltarToque(toque(200, 100));
    c.aoTocar(toque(100, 100));
    c.aoSoltarToque(toque(200, 100));
    expect(c.ativo).toBe(AMBIENTES_VITRINE.length - 1);
    c.aoTocar(toque(100, 100));
    c.aoSoltarToque(toque(150, 300));
    expect(c.ativo).toBe(AMBIENTES_VITRINE.length - 1);
  });

  it('com "reduzir movimento" não troca sozinho', fakeAsync(() => {
    montar(false);
    passar(TEMPO_AMBIENTE * 3);
    expect(c.ativo).toBe(0);
  }));
});
