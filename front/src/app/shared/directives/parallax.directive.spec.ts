import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { deslocamentoParallax, ParallaxDirective } from './parallax.directive';

@Component({
  template: '<div style="position: relative; height: 200px"><img [appParallax]="true" alt="" style="position: absolute; height: 300px" /></div>',
})
class HostComponent {}

describe('ParallaxDirective', () => {
  /** Espera o observador e o quadro de animação, sem depender da velocidade da máquina. */
  const ate = async (pronto: () => boolean) => {
    for (let i = 0; i < 100 && !pronto(); i++) {
      await new Promise((ok) => setTimeout(ok, 30));
    }
  };

  it('anda de -folga a +folga e fica no zero no meio da janela', () => {
    expect(deslocamentoParallax(300, 200, 800, 40)).toBeCloseTo(0, 5);
    expect(deslocamentoParallax(800, 200, 800, 40)).toBe(-40);
    expect(deslocamentoParallax(-200, 200, 800, 40)).toBe(40);
    expect(deslocamentoParallax(5000, 200, 800, 40)).toBe(-40);
    expect(deslocamentoParallax(800, 200, 800, 0)).toBe(0);
  });

  it('com a moldura na tela, move a foto com translate3d', async () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    TestBed.configureTestingModule({ declarations: [HostComponent, ParallaxDirective] });
    const f = TestBed.createComponent(HostComponent);
    document.body.prepend(f.nativeElement);
    f.detectChanges();
    const img = f.nativeElement.querySelector('img') as HTMLImageElement;
    await ate(() => !!img.style.transform);
    expect(img.style.transform).toMatch(/^translate3d\(0px, /);
    f.destroy();
    f.nativeElement.remove();
  });
});
