import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedModule } from '@shared/shared.module';

@Component({
  template: `
    <app-carrossel-foco [itens]="itens" rotulo="Letras" [inicial]="inicial">
      <ng-template let-item let-foco="foco" let-i="indice"
        ><span class="conteudo" [class.com-foco]="foco">{{ item }}-{{ i }}</span></ng-template
      >
    </app-carrossel-foco>
  `,
})
class HospedeComponent {
  itens = ['a', 'b', 'c', 'd', 'e'];
  inicial = 2;
}

describe('CarrosselFocoComponent', () => {
  let f: ComponentFixture<HospedeComponent>;
  let el: HTMLElement;

  const lis = () => Array.from(el.querySelectorAll('li.item')) as HTMLElement[];
  const focos = () =>
    lis()
      .map((l, i) => (l.classList.contains('item--foco') ? i : -1))
      .filter((i) => i >= 0);
  const evento = (tipo: string, init: any = {}) => new MouseEvent(tipo, { bubbles: true, ...init });

  beforeEach(() => {
    TestBed.configureTestingModule({ declarations: [HospedeComponent], imports: [SharedModule] });
    f = TestBed.createComponent(HospedeComponent);
    f.detectChanges();
    el = f.nativeElement;
  });

  it('desenha um item por elemento, com o modelo recebendo item, foco e índice', () => {
    expect(lis().length).toBe(5);
    expect(lis().map((l) => (l.querySelector('.conteudo') as HTMLElement).textContent)).toEqual(['a-0', 'b-1', 'c-2', 'd-3', 'e-4']);
  });

  it('começa com o item `inicial` em foco (só um) e só ele na ordem de tabulação', () => {
    expect(focos()).toEqual([2]);
    expect(lis().map((l) => l.tabIndex)).toEqual([-1, -1, 0, -1, -1]);
    expect(el.querySelectorAll('.conteudo.com-foco').length).toBe(1);
  });

  it('movimento real do mouse sobre o item põe o foco nele', () => {
    lis()[4].dispatchEvent(evento('mousemove', { clientX: 10, clientY: 10 }));
    f.detectChanges();
    expect(focos()).toEqual([4]);
  });

  it('mousemove com as mesmas coordenadas (evento falso da rolagem) é ignorado', () => {
    lis()[4].dispatchEvent(evento('mousemove', { clientX: 10, clientY: 10 }));
    lis()[0].dispatchEvent(evento('mousemove', { clientX: 10, clientY: 10 }));
    f.detectChanges();
    expect(focos()).toEqual([4]);
  });

  it('clique no item foca o item', () => {
    lis()[0].click();
    f.detectChanges();
    expect(focos()).toEqual([0]);
  });

  it('setas, Home e End movem o foco e respeitam os limites', () => {
    const trilho = el.querySelector('ul.trilho') as HTMLElement;
    const tecla = (key: string) => {
      trilho.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
      f.detectChanges();
    };
    tecla('ArrowRight');
    expect(focos()).toEqual([3]);
    tecla('End');
    expect(focos()).toEqual([4]);
    tecla('ArrowRight');
    expect(focos()).toEqual([4]);
    tecla('Home');
    expect(focos()).toEqual([0]);
    tecla('ArrowLeft');
    expect(focos()).toEqual([0]);
    tecla('a');
    expect(focos()).toEqual([0]);
  });

  it('botões anterior e próximo: mostram o contador e desabilitam nas pontas', () => {
    const ant = el.querySelector('[data-teste=carrossel-anterior]') as HTMLButtonElement;
    const prox = el.querySelector('[data-teste=carrossel-proximo]') as HTMLButtonElement;
    const contador = () => (el.querySelector('[data-teste=carrossel-contador]') as HTMLElement).textContent;
    const barra = () => (el.querySelector('[data-teste=carrossel-progresso]') as HTMLElement).style.width;
    expect(contador()).toBe('03 / 05');
    expect(barra()).toBe('60%');
    prox.click();
    f.detectChanges();
    expect(focos()).toEqual([3]);
    expect(contador()).toBe('04 / 05');
    expect(barra()).toBe('80%');
    ant.click();
    ant.click();
    ant.click();
    f.detectChanges();
    expect(focos()).toEqual([0]);
    expect(ant.disabled).toBe(true);
    expect(prox.disabled).toBe(false);
  });

  it('sem o modelo de palco, não desenha o palco', () => {
    expect(el.querySelector('[data-teste=carrossel-palco]')).toBeNull();
  });

  it('é um grupo com rótulo para leitor de tela e usa scroll-snap no trilho', () => {
    const grupo = el.querySelector('.carrossel') as HTMLElement;
    expect(grupo.getAttribute('role')).toBe('group');
    expect(grupo.getAttribute('aria-label')).toBe('Letras');
    expect(getComputedStyle(el.querySelector('ul.trilho') as HTMLElement).getPropertyValue('scroll-snap-type')).toContain('x');
  });
});
