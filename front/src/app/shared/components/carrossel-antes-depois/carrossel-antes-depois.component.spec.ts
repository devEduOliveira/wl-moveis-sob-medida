import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { COMPARACOES } from '../../../features/portfolio/portfolio.conteudo';
import { SharedModule } from '../../shared.module';
import { CarrosselAntesDepoisComponent } from './carrossel-antes-depois.component';

describe('CarrosselAntesDepoisComponent', () => {
  const pares = COMPARACOES.map((p, i) => ({ ...p, ambiente: 'ambiente-' + i, slug: 'projeto-' + i }));

  function montar() {
    TestBed.configureTestingModule({ imports: [SharedModule, RouterTestingModule] });
    const f = TestBed.createComponent(CarrosselAntesDepoisComponent);
    f.componentInstance.projetos = pares;
    f.detectChanges();
    const el = f.nativeElement as HTMLElement;
    const botao = (nome: string) => el.querySelector(`[data-teste=antes-depois-${nome}]`) as HTMLButtonElement;
    const contador = () => (el.querySelector('[data-teste=antes-depois-contador]') as HTMLElement).textContent?.trim();
    return { f, el, botao, contador };
  }

  it('um slide por par, com o nome do projeto, o ambiente e o link', () => {
    const { el } = montar();
    const slides = el.querySelectorAll('li.par');
    expect(slides.length).toBe(pares.length);
    expect(slides.length).toBeGreaterThanOrEqual(2);
    expect(slides[0].querySelector('app-antes-depois')).not.toBeNull();
    expect(slides[0].textContent).toContain(pares[0].titulo);
    expect(slides[0].textContent).toContain(pares[0].ambiente);
    expect(slides[0].querySelector('a')?.getAttribute('href')).toBe('/portfolio/' + pares[0].slug);
  });

  it('a legenda fica sobre a foto, na faixa de vidro', () => {
    const ficha = montar().el.querySelector('li.par .par__ficha') as HTMLElement;
    expect(ficha.classList).toContain('legenda-vidro');
    expect(getComputedStyle(ficha).position).toBe('absolute');
  });

  it('o divisor só é arrastado pela alça, para o resto da foto ficar livre para o deslize', () => {
    expect(montar().el.querySelector('img-comparison-slider')?.getAttribute('handle')).toBe('true');
  });

  it('as setas andam um par por vez, atualizam o contador e desabilitam nas pontas', () => {
    const { f, botao, contador } = montar();
    const total = String(pares.length).padStart(2, '0');
    expect(contador()).toBe('01 / ' + total);
    expect(botao('anterior').disabled).toBe(true);
    for (let i = 1; i < pares.length; i++) {
      botao('proximo').click();
      f.componentRef.changeDetectorRef.markForCheck();
      f.detectChanges();
    }
    expect(contador()).toBe(total + ' / ' + total);
    expect(botao('proximo').disabled).toBe(true);
  });
});
