import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { InicioModule } from '../inicio.module';
import { InicioPaginaComponent } from './inicio-pagina.component';

describe('InicioPaginaComponent', () => {
  it('renderiza o hero com o título principal', () => {
    TestBed.configureTestingModule({ imports: [InicioModule, RouterTestingModule] });
    const f = TestBed.createComponent(InicioPaginaComponent);
    f.detectChanges();
    expect(f.nativeElement.querySelector('h1').textContent).toContain('Móveis sob medida');
  });
});
