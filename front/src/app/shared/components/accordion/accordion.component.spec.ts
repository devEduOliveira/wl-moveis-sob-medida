import { CommonModule } from '@angular/common';
import { TestBed } from '@angular/core/testing';

import { AccordionComponent } from './accordion.component';

describe('AccordionComponent', () => {
  function criar() {
    TestBed.configureTestingModule({ declarations: [AccordionComponent], imports: [CommonModule] });
    const f = TestBed.createComponent(AccordionComponent);
    f.componentInstance.itens = [
      { titulo: 'A', texto: 'Resposta A' },
      { titulo: 'B', texto: 'Resposta B' },
    ];
    f.detectChanges();
    return f;
  }

  it('começa tudo fechado, com painel hidden ligado ao botão', () => {
    const f = criar();
    const bs = Array.from((f.nativeElement as HTMLElement).querySelectorAll('button'));
    expect(bs.map((b) => b.getAttribute('aria-expanded'))).toEqual(['false', 'false']);
    bs.forEach((b) => {
      const p = (f.nativeElement as HTMLElement).querySelector('#' + b.getAttribute('aria-controls')) as HTMLElement;
      expect(p.hidden).toBe(true);
    });
  });

  it('abre e fecha ao clicar, mantendo vários abertos', () => {
    const f = criar();
    const bs = Array.from((f.nativeElement as HTMLElement).querySelectorAll('button'));
    bs[0].click();
    f.detectChanges();
    bs[1].click();
    f.detectChanges();
    expect(bs.map((b) => b.getAttribute('aria-expanded'))).toEqual(['true', 'true']);
    bs[0].click();
    f.detectChanges();
    expect(bs.map((b) => b.getAttribute('aria-expanded'))).toEqual(['false', 'true']);
  });
});
