import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { SERVICOS } from '../inicio-pagina/inicio.conteudo';
import { InicioModule } from '../inicio.module';
import { VitrineServicosComponent } from './vitrine-servicos.component';

describe('VitrineServicosComponent', () => {
  let f: ComponentFixture<VitrineServicosComponent>;
  let el: HTMLElement;
  let c: VitrineServicosComponent;

  function montar(automatico = true): void {
    TestBed.configureTestingModule({ imports: [InicioModule, RouterTestingModule] });
    f = TestBed.createComponent(VitrineServicosComponent);
    c = f.componentInstance;
    c.automatico = automatico;
    c.servicos = SERVICOS;
    el = f.nativeElement;
    f.detectChanges();
  }

  const itens = () => Array.from(el.querySelectorAll<HTMLElement>('.vitrine__item'));
  const ativos = () =>
    itens()
      .map((li, i) => (li.classList.contains('vitrine__item--ativo') ? i : -1))
      .filter((i) => i >= 0);
  const barra = () => el.querySelector<HTMLElement>('.vitrine__progresso');
  const disparar = (alvo: Element, tipo: string) => {
    alvo.dispatchEvent(new Event(tipo, { bubbles: true }));
    f.detectChanges();
  };
  const terminarBarra = () => disparar(barra() as HTMLElement, 'animationend');

  it('mostra uma foto por ambiente, com a primeira ativa e a barra de progresso nela', () => {
    montar();
    expect(el.querySelectorAll('.vitrine__foto').length).toBe(SERVICOS.length);
    expect(el.querySelectorAll('.vitrine__foto--ativa').length).toBe(1);
    expect(ativos()).toEqual([0]);
    expect(itens()[0].querySelector('.vitrine__progresso')).not.toBeNull();
  });

  it('quando a barra termina, passa ao próximo e volta ao começo no fim', () => {
    montar();
    SERVICOS.forEach((_, i) => {
      terminarBarra();
      expect(ativos()).toEqual([(i + 1) % SERVICOS.length]);
    });
  });

  it('passar o mouse mostra o ambiente e pausa; tirar o mouse retoma', () => {
    montar();
    disparar(itens()[3], 'mouseenter');
    expect(ativos()).toEqual([3]);
    expect(barra()?.classList).toContain('vitrine__progresso--pausado');
    terminarBarra();
    expect(ativos()).toEqual([3]);
    disparar(el.querySelector('.vitrine__lista') as Element, 'mouseleave');
    terminarBarra();
    expect(ativos()).toEqual([4]);
  });

  it('clicar escolhe o ambiente e encerra a troca automática', () => {
    montar();
    (itens()[2].querySelector('button') as HTMLButtonElement).click();
    f.detectChanges();
    expect(ativos()).toEqual([2]);
    expect(barra()).toBeNull();
  });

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
    expect(c.ativo).toBe(SERVICOS.length - 1);
    c.aoTocar(toque(100, 100));
    c.aoSoltarToque(toque(150, 300));
    expect(c.ativo).toBe(SERVICOS.length - 1);
  });

  it('com "reduzir movimento" não há barra nem troca automática', () => {
    montar(false);
    expect(barra()).toBeNull();
    c.avancar();
    expect(c.ativo).toBe(0);
  });
});
