import { TestBed } from '@angular/core/testing';

import { SharedModule } from '@shared/shared.module';
import { FaqPaginaComponent } from './faq-pagina.component';

describe('FaqPaginaComponent', () => {
  it('lista as quatro perguntas', () => {
    TestBed.configureTestingModule({ declarations: [FaqPaginaComponent], imports: [SharedModule] });
    const f = TestBed.createComponent(FaqPaginaComponent);
    f.detectChanges();
    const t = Array.from((f.nativeElement as HTMLElement).querySelectorAll('button')).map((b) => (b.textContent || '').toLowerCase());
    expect(t.length).toBe(4);
    expect(t.some((x) => x.includes('prazo'))).toBe(true);
    expect(t.some((x) => x.includes('pagamento'))).toBe(true);
  });
});
