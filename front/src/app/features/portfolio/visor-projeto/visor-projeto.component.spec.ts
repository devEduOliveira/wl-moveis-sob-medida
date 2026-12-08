import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedModule } from '@shared/shared.module';
import { PROJETOS } from '../portfolio.conteudo';
import { VisorProjetoComponent } from './visor-projeto.component';

describe('VisorProjetoComponent', () => {
  let f: ComponentFixture<VisorProjetoComponent>;
  let c: VisorProjetoComponent;
  let el: HTMLElement;
  const projeto = PROJETOS[0];

  beforeEach(() => {
    TestBed.configureTestingModule({ declarations: [VisorProjetoComponent], imports: [SharedModule] });
    f = TestBed.createComponent(VisorProjetoComponent);
    c = f.componentInstance;
    c.fotos = projeto.fotos;
    c.titulo = projeto.titulo;
    c.ambiente = projeto.ambiente;
    el = f.nativeElement;
    document.body.appendChild(el);
    f.detectChanges();
  });

  afterEach(() => el.remove());

  const ativa = () => Array.from(el.querySelectorAll('.visor__foto')).findIndex((i) => i.classList.contains('visor__foto--ativa'));
  const minis = () => Array.from(el.querySelectorAll<HTMLButtonElement>('.miniatura'));
  const tecla = (key: string, alvo: EventTarget = document.body) => {
    alvo.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    f.detectChanges();
  };

  it('abre na primeira foto, com nome e ambiente sobre a faixa desfocada e uma miniatura por foto', () => {
    expect(ativa()).toBe(0);
    const ficha = el.querySelector('.visor__ficha') as HTMLElement;
    expect(ficha.classList).toContain('legenda-vidro');
    expect(ficha.querySelector('h1')?.textContent).toBe(projeto.titulo);
    expect(ficha.textContent).toContain(projeto.ambiente);
    expect(minis().length).toBe(projeto.fotos.length);
  });

  it('clicar numa miniatura troca a foto grande', () => {
    minis()[2].click();
    f.detectChanges();
    expect(ativa()).toBe(2);
    expect(minis()[2].getAttribute('aria-current')).toBe('true');
  });

  it('as setas da foto passam e dão a volta', () => {
    (el.querySelector('.visor__seta--ant') as HTMLButtonElement).click();
    f.detectChanges();
    expect(ativa()).toBe(projeto.fotos.length - 1);
    (el.querySelector('.visor__seta--prox') as HTMLButtonElement).click();
    f.detectChanges();
    expect(ativa()).toBe(0);
  });

  it('teclado troca a foto, menos quando o foco está em outra parte da página', () => {
    tecla('ArrowRight');
    expect(ativa()).toBe(1);
    tecla('ArrowLeft', minis()[0]);
    expect(ativa()).toBe(0);
    const fora = document.body.appendChild(document.createElement('button'));
    tecla('ArrowRight', fora);
    expect(ativa()).toBe(0);
    fora.remove();
  });

  it('deslizar troca a foto; deslize vertical não', () => {
    const toque = (x: number, y: number) => ({ changedTouches: [{ clientX: x, clientY: y }] } as any);
    c.aoTocar(toque(200, 100));
    c.aoSoltarToque(toque(80, 110));
    expect(c.atual).toBe(1);
    c.aoTocar(toque(100, 100));
    c.aoSoltarToque(toque(150, 300));
    expect(c.atual).toBe(1);
  });
});
