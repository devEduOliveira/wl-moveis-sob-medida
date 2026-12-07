import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { SharedModule } from '@shared/shared.module';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  function montar(entradas: Partial<FooterComponent>): HTMLElement {
    TestBed.configureTestingModule({ imports: [SharedModule, RouterTestingModule] });
    const f = TestBed.createComponent(FooterComponent);
    Object.assign(f.componentInstance, entradas);
    f.detectChanges();
    return f.nativeElement;
  }
  const completo = {
    marca: 'WL Móveis sob Medida',
    frase: 'Frase curta.',
    telefone: '(11) 90000-0000',
    whatsapp: 'https://wa.me/5511900000000',
    email: 'a@b.com',
    endereco: 'Rua A, 1',
    instagram: 'https://www.instagram.com/wl',
    horario: 'Seg a sex',
    copyright: '© 2026 WL Móveis sob Medida',
  };

  it('tem 3 colunas (marca, contato, Instagram e horário) e nenhuma lista de links de navegação', () => {
    const el = montar(completo);
    expect(el.querySelectorAll('.rodape__bloco').length).toBe(3);
    expect(el.querySelector('nav')).toBeNull();
    expect(
      Array.from(el.querySelectorAll('a')).some((a) => a.hasAttribute('routerLink') || /^\/(inicio|portfolio|sobre|faq)/.test(a.getAttribute('href') || ''))
    ).toBe(false);
  });

  it('o contato tem ícone SVG de WhatsApp, telefone, e-mail e endereço, e o Instagram e o horário também', () => {
    const el = montar(completo);
    const col2 = el.querySelectorAll('.rodape__bloco')[1];
    expect(col2.querySelectorAll('svg').length).toBe(4);
    expect(col2.querySelector('a[href^="https://wa.me/"]')).not.toBeNull();
    expect(col2.querySelector('a[href^="tel:+55"]')).not.toBeNull();
    expect(col2.querySelector('a[href="mailto:a@b.com"]')).not.toBeNull();
    expect(col2.textContent).toContain('Rua A, 1');
    const col3 = el.querySelectorAll('.rodape__bloco')[2];
    expect(col3.querySelectorAll('svg').length).toBe(2);
    expect(col3.textContent).toContain('Instagram @wl');
    expect(col3.textContent).toContain('Horário de atendimento');
    expect(col3.textContent).toContain('Seg a sex');
  });

  it('termina com uma linha de copyright', () => {
    expect((montar(completo).querySelector('.rodape__base') as HTMLElement).textContent?.trim()).toBe('© 2026 WL Móveis sob Medida');
  });

  it('sem dados de contato, as colunas 2 e 3 não aparecem', () => {
    const el = montar({ marca: 'WL', frase: 'x' });
    expect(el.querySelectorAll('.rodape__bloco').length).toBe(1);
  });
});
