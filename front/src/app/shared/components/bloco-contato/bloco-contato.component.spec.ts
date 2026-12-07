import { TestBed } from '@angular/core/testing';

import { SharedModule } from '@shared/shared.module';
import { BlocoContatoComponent } from './bloco-contato.component';

describe('BlocoContatoComponent', () => {
  const completo = {
    telefone: '(11) 90000-0000',
    whatsapp: 'https://wa.me/5511900000000',
    email: 'a@b.com',
    endereco: 'Rua A, 1',
    instagram: 'https://www.instagram.com/wl',
    horario: 'Seg a sex',
  };

  function montar(entradas: Partial<BlocoContatoComponent>) {
    TestBed.configureTestingModule({ imports: [SharedModule] });
    const f = TestBed.createComponent(BlocoContatoComponent);
    Object.assign(f.componentInstance, entradas);
    f.detectChanges();
    return f;
  }

  it('mostra um cartão com ícone para WhatsApp, telefone, e-mail, endereço, horário e Instagram, na ordem', () => {
    const el: HTMLElement = montar(completo).nativeElement;
    const rotulos = Array.from(el.querySelectorAll('.cartao__rotulo')).map((r) => r.textContent);
    expect(rotulos).toEqual(['WhatsApp', 'Telefone', 'E-mail', 'Endereço', 'Horário de atendimento', 'Instagram']);
    expect(el.querySelectorAll('.cartao app-icone svg').length).toBe(6);
  });

  it('os cartões de ação são links certos e o horário é só informativo', () => {
    const el: HTMLElement = montar(completo).nativeElement;
    expect(el.querySelector('a.cartao[href="https://wa.me/5511900000000"]')).not.toBeNull();
    expect(el.querySelector('a.cartao[href="tel:+5511900000000"]')).not.toBeNull();
    expect(el.querySelector('a.cartao[href="mailto:a@b.com"]')).not.toBeNull();
    expect(el.querySelector('a.cartao[href^="https://www.google.com/maps/search/"]')).not.toBeNull();
    expect(el.querySelectorAll('a.cartao').length).toBe(5);
    expect(el.querySelectorAll('div.cartao').length).toBe(1);
    el.querySelectorAll('a.cartao[target="_blank"]').forEach((a) => expect(a.getAttribute('rel')).toBe('noopener noreferrer'));
  });

  it('cada cartão só existe com o dado preenchido', () => {
    const el: HTMLElement = montar({ email: 'a@b.com' }).nativeElement;
    expect(el.querySelectorAll('.cartao').length).toBe(1);
  });

  it('o mapa só aparece (iframe) depois de entrar na tela: no início há só o link', () => {
    const el: HTMLElement = montar(completo).nativeElement;
    expect(el.querySelector('app-mapa-sob-demanda')).not.toBeNull();
    expect(el.querySelector('iframe')).toBeNull();
  });
});
