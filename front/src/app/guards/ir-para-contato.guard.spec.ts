import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { IrParaContatoGuard } from './ir-para-contato.guard';

describe('IrParaContatoGuard', () => {
  it('leva /contato para a seção #contato da home', () => {
    TestBed.configureTestingModule({ imports: [RouterTestingModule] });
    const destino = TestBed.inject(IrParaContatoGuard).canActivate();
    expect(TestBed.inject(Router).serializeUrl(destino)).toBe('/inicio#contato');
  });
});
