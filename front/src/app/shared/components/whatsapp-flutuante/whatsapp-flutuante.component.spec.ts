import { TestBed } from '@angular/core/testing';

import { ConfigService } from '@core/services/config.service';
import { WhatsappFlutuanteComponent } from './whatsapp-flutuante.component';

function montar(whatsapp: string) {
  TestBed.configureTestingModule({
    declarations: [WhatsappFlutuanteComponent],
    providers: [{ provide: ConfigService, useValue: { site: { whatsapp } } }],
  });
  const f = TestBed.createComponent(WhatsappFlutuanteComponent);
  f.detectChanges();
  return f.nativeElement as HTMLElement;
}

describe('WhatsappFlutuanteComponent', () => {
  it('monta o href só com dígitos e abre em nova aba', () => {
    const a = montar('wa.me/(21) 98888-7777').querySelector('a') as HTMLAnchorElement;
    expect(a.getAttribute('href')).toBe('https://wa.me/5521988887777');
    expect(a.getAttribute('target')).toBe('_blank');
    expect(a.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('sem número não renderiza o link', () => {
    expect(montar('').querySelector('a')).toBeNull();
  });

  it('tem nome acessível e o ícone em SVG', () => {
    const a = montar('11999998888').querySelector('a') as HTMLAnchorElement;
    expect(a.getAttribute('aria-label')).toBe('Conversar no WhatsApp (abre em nova aba)');
    expect(a.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('some quando o menu do celular está aberto', () => {
    TestBed.configureTestingModule({
      declarations: [WhatsappFlutuanteComponent],
      providers: [{ provide: ConfigService, useValue: { site: { whatsapp: '11999998888' } } }],
    });
    const f = TestBed.createComponent(WhatsappFlutuanteComponent);
    f.componentInstance.oculto = true;
    f.detectChanges();
    expect((f.nativeElement as HTMLElement).querySelector('a')).toBeNull();
  });
});
