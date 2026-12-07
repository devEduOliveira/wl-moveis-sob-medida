import { TestBed } from '@angular/core/testing';

import { EstrelasComponent } from './estrelas.component';

describe('EstrelasComponent', () => {
  function render(nota: any) {
    TestBed.configureTestingModule({ declarations: [EstrelasComponent] });
    const f = TestBed.createComponent(EstrelasComponent);
    f.componentInstance.nota = nota;
    f.detectChanges();
    const el = f.nativeElement as HTMLElement;
    return {
      rotulo: el.querySelector('[role="img"]')?.getAttribute('aria-label') ?? null,
      cheias: el.querySelectorAll('.estrela--cheia').length,
      total: el.querySelectorAll('.estrela').length,
    };
  }

  it('mostra 4 de 5 estrelas cheias e o rótulo "Nota 4 de 5"', () => {
    expect(render(4)).toEqual({ rotulo: 'Nota 4 de 5', cheias: 4, total: 5 });
  });

  it('limita notas acima de 5 a 5', () => {
    expect(render(9)).toEqual({ rotulo: 'Nota 5 de 5', cheias: 5, total: 5 });
  });

  it('arredonda nota fracionária', () => {
    expect(render(3.6).rotulo).toBe('Nota 4 de 5');
  });

  [undefined, null, 0, -2, NaN].forEach((n) => {
    it('não exibe nada com nota ' + n, () => {
      expect(render(n)).toEqual({ rotulo: null, cheias: 0, total: 0 });
    });
  });
});
