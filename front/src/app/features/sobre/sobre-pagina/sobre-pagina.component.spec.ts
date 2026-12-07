import { TestBed } from '@angular/core/testing';

import { SharedModule } from '@shared/shared.module';
import { BLOCOS, OFICINA } from './sobre.conteudo';
import { SobrePaginaComponent } from './sobre-pagina.component';

describe('SobrePaginaComponent', () => {
  function criar(): HTMLElement {
    TestBed.configureTestingModule({ declarations: [SobrePaginaComponent], imports: [SharedModule] });
    const f = TestBed.createComponent(SobrePaginaComponent);
    f.detectChanges();
    return f.nativeElement as HTMLElement;
  }

  it('mostra história, como trabalhamos, só MDF e oficina, sem a seção de equipe', () => {
    const el = criar();
    const h2 = Array.from(el.querySelectorAll('h2')).map((h) => h.textContent);
    expect(h2).toEqual(['Nossa história', 'Como trabalhamos', 'Só MDF, bem feito', 'Nossa oficina']);
    expect(el.textContent).not.toContain('Nossa equipe');
  });

  it('alterna a foto de lado: só os blocos de índice ímpar são invertidos', () => {
    const linhas = Array.from(criar().querySelectorAll('.linha'));
    expect(linhas.length).toBe(BLOCOS.length);
    expect(linhas.map((l) => l.classList.contains('linha--invertida'))).toEqual(BLOCOS.map((_, i) => i % 2 === 1));
  });

  it('a oficina é uma galeria de 3 a 4 fotos, todas com alt e legenda', () => {
    const figuras = Array.from(criar().querySelectorAll('.galeria figure'));
    expect(figuras.length).toBe(OFICINA.fotos.length);
    expect(figuras.length).toBeGreaterThanOrEqual(3);
    expect(figuras.length).toBeLessThanOrEqual(4);
    figuras.forEach((fig) => {
      expect((fig.querySelector('img') as HTMLImageElement).alt.trim()).not.toBe('');
      expect((fig.querySelector('figcaption') as HTMLElement).textContent?.trim()).not.toBe('');
    });
  });
});
