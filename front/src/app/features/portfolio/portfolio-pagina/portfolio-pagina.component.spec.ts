import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { PortfolioPaginaComponent } from './portfolio-pagina.component';

describe('PortfolioPaginaComponent', () => {
  it('lista todos os projetos no mosaico e mostra o chip "todos" mais os cinco ambientes sem parâmetro', () => {
    TestBed.configureTestingModule({
      declarations: [PortfolioPaginaComponent],
      imports: [RouterTestingModule],
      schemas: [NO_ERRORS_SCHEMA],
    });
    const f = TestBed.createComponent(PortfolioPaginaComponent);
    f.detectChanges();
    expect(f.nativeElement.querySelectorAll('button[app-chip-filtro]').length).toBe(6);
    expect(f.nativeElement.querySelectorAll('a.tile').length).toBe(6);
  });
});
