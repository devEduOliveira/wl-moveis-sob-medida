import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { CHAVE_TEMA } from '@core/services/theme.service';
import { IconeComponent } from '../icone/icone.component';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({ declarations: [HeaderComponent, IconeComponent], imports: [RouterTestingModule] }));

  function criar() {
    const f = TestBed.createComponent(HeaderComponent);
    f.componentInstance.marca = 'Marca';
    f.componentInstance.itens = [{ rotulo: 'Contato', rota: '/contato' }];
    f.detectChanges();
    const el: HTMLElement = f.nativeElement;
    return { f, botao: el.querySelector('button') as HTMLButtonElement, menu: el.querySelector('nav') as HTMLElement };
  }

  it('começa fechado e mostra a marca e os links', () => {
    const { f, botao, menu } = criar();
    expect(botao.getAttribute('aria-expanded')).toBe('false');
    expect(menu.classList.contains('cabecalho__menu--aberto')).toBe(false);
    expect(f.nativeElement.querySelector('.cabecalho__marca').textContent).toBe('Marca');
    expect(menu.querySelector('a')?.textContent).toBe('Contato');
  });

  it('o clique abre e fecha', () => {
    const { botao, menu } = criar();
    botao.click();
    expect(botao.getAttribute('aria-expanded')).toBe('true');
    expect(menu.classList.contains('cabecalho__menu--aberto')).toBe(true);
    botao.click();
    expect(botao.getAttribute('aria-expanded')).toBe('false');
  });

  it('Esc fecha e devolve o foco ao botão', () => {
    const { botao, menu } = criar();
    botao.click();
    (menu.querySelector('a') as HTMLElement).focus();
    menu.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(botao.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(botao);
  });

  it('sobre o hero começa transparente e fica sólido ao rolar ou ao abrir o menu', () => {
    const { f, botao } = criar();
    const transparente = () => (f.nativeElement as HTMLElement).querySelector('.cabecalho--transparente') !== null;
    expect(transparente()).toBe(false);
    f.componentInstance.sobreHero = true;
    f.detectChanges();
    expect(transparente()).toBe(true);
    botao.click();
    expect(transparente()).toBe(false);
    botao.click();
    f.componentInstance.rolado = true;
    f.detectChanges();
    expect(transparente()).toBe(false);
  });

  it('com o menu aberto a página atrás não rola, e volta a rolar ao fechar', () => {
    const { botao } = criar();
    botao.click();
    expect(document.body.style.overflow).toBe('hidden');
    botao.click();
    expect(document.body.style.overflow).toBe('');
  });

  it('Esc com o menu fechado não faz nada', () => {
    const { botao } = criar();
    botao.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(botao.getAttribute('aria-expanded')).toBe('false');
  });

  it('o botão de tema alterna claro/escuro, salva a escolha e diz no aria-label o que o clique faz', () => {
    const html = document.documentElement;
    localStorage.removeItem(CHAVE_TEMA);
    const { f } = criar();
    const tema = (f.nativeElement as HTMLElement).querySelector('[data-teste="alternar-tema"]') as HTMLButtonElement;
    expect(tema.closest('nav')).not.toBeNull();
    expect(tema.getAttribute('aria-label')).toBe('Ativar tema escuro');

    tema.click();
    f.detectChanges();
    expect(html.dataset['tema']).toBe('escuro');
    expect(localStorage.getItem(CHAVE_TEMA)).toBe('escuro');
    expect(tema.getAttribute('aria-label')).toBe('Ativar tema claro');

    tema.click();
    f.detectChanges();
    expect(html.dataset['tema']).toBe('claro');

    localStorage.removeItem(CHAVE_TEMA);
    delete html.dataset['tema'];
  });
});
