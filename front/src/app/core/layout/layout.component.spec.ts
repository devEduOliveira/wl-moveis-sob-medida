import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { SharedModule } from '@shared/shared.module';
import { ACAO_ORCAMENTO, ITENS_MENU, LayoutComponent, rotaDaHome } from './layout.component';

describe('LayoutComponent', () => {
  function montar() {
    TestBed.configureTestingModule({ declarations: [LayoutComponent], imports: [SharedModule, RouterTestingModule] });
    const f = TestBed.createComponent(LayoutComponent);
    f.detectChanges();
    return f;
  }

  it('mostra o logo no cabeçalho, com "WL" em destaque', () => {
    const el: HTMLElement = montar().nativeElement;
    const marca = el.querySelector('app-header .cabecalho__marca') as HTMLElement;
    expect(marca.textContent).toBe('WL Móveis sob Medida');
    expect(marca.querySelector('.cabecalho__wl')?.textContent).toBe('WL');
  });

  it('o menu tem Início, Portfólio, Mostruário, Sobre, Contato e o botão Orçamento (sem Serviços)', () => {
    const el: HTMLElement = montar().nativeElement;
    const links = Array.from(el.querySelectorAll('app-header nav .cabecalho__link, app-header nav .cabecalho__acao')).map((a) => a.textContent?.trim());
    expect(links).toEqual(['Início', 'Portfólio', 'Mostruário', 'Sobre', 'Contato', 'Orçamento']);
    expect(ITENS_MENU.length).toBe(5);
    expect(ACAO_ORCAMENTO.rota).toBe('/orcamento');
  });

  it('"Contato" aponta para a seção #contato da home', () => {
    const el: HTMLElement = montar().nativeElement;
    const contato = Array.from(el.querySelectorAll('app-header .cabecalho__link')).find((a) => a.textContent?.trim() === 'Contato');
    expect(contato?.getAttribute('href')).toBe('/inicio#contato');
  });

  it('o cabeçalho não traz telefone, e-mail nem endereço, e tem o ícone do WhatsApp', () => {
    const cabecalho = montar().nativeElement.querySelector('app-header') as HTMLElement;
    expect(cabecalho.querySelector('a[href^="tel:"], a[href^="mailto:"]')).toBeNull();
    expect(cabecalho.textContent).not.toMatch(/Rua |@|\(\d{2}\)/);
    expect(cabecalho.querySelector('.cabecalho__whatsapp')?.getAttribute('href')).toContain('wa.me');
  });

  it('só a home conta como página com hero sob o cabeçalho', () => {
    ['/', '/inicio', '/inicio#contato', '/inicio?x=1'].forEach((u) => expect(rotaDaHome(u)).toBe(true));
    ['/portfolio', '/mostruario', '/inicio/outra'].forEach((u) => expect(rotaDaHome(u)).toBe(false));
  });

  it('reserva o espaço da rota, entre o cabeçalho e o rodapé', () => {
    const el: HTMLElement = montar().nativeElement;
    expect(el.querySelector('main.conteudo router-outlet')).not.toBeNull();
    expect(el.querySelector('app-footer')).not.toBeNull();
  });

  it('o rodapé traz a marca, o e-mail e o © 2026', () => {
    const el: HTMLElement = montar().nativeElement;
    expect(el.querySelector('app-footer')?.textContent).toContain('contato@');
    expect(el.querySelector('app-footer small')?.textContent).toBe('© 2026 WL Móveis sob Medida');
  });

  it('o WhatsApp some quando o menu do celular abre e volta quando fecha', () => {
    const f = montar();
    const el: HTMLElement = f.nativeElement;
    expect(el.querySelector('app-whatsapp-flutuante a')).not.toBeNull();
    (el.querySelector('app-header button') as HTMLButtonElement).click();
    f.detectChanges();
    expect(el.querySelector('app-whatsapp-flutuante a')).toBeNull();
    (el.querySelector('app-header button') as HTMLButtonElement).click();
    f.detectChanges();
    expect(el.querySelector('app-whatsapp-flutuante a')).not.toBeNull();
  });
});
