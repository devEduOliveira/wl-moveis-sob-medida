import { TestBed } from '@angular/core/testing';

import { CHAVE_TEMA, ThemeService } from './theme.service';

describe('ThemeService', () => {
  const html = document.documentElement;
  const cor = (nome: string) => getComputedStyle(html).getPropertyValue(nome).trim().toLowerCase();
  const limpar = () => {
    localStorage.removeItem(CHAVE_TEMA);
    delete html.dataset['tema'];
  };

  beforeEach(limpar);
  afterEach(limpar);

  const servico = () => TestBed.inject(ThemeService);

  it('sem escolha salva, inicia no tema claro e não grava nada', () => {
    servico().iniciar();
    expect(html.dataset['tema']).toBe('claro');
    expect(localStorage.getItem(CHAVE_TEMA)).toBeNull();
    expect(cor('--cor-fundo')).toBe('#f7f4ef');
  });

  it('definir troca as cores e salva a escolha', () => {
    servico().definir('escuro');
    expect(html.dataset['tema']).toBe('escuro');
    expect(localStorage.getItem(CHAVE_TEMA)).toBe('escuro');
    expect(cor('--cor-fundo')).toBe('#14110f');
    expect(cor('--cor-texto')).toBe('#ede4d6');
  });

  it('iniciar aplica a escolha salva, e alternar volta ao claro', () => {
    localStorage.setItem(CHAVE_TEMA, 'escuro');
    const s = servico();
    s.iniciar();
    expect(s.tema).toBe('escuro');
    expect(cor('--cor-marca')).toBe('#4a3426');
    s.alternar();
    expect(s.tema).toBe('claro');
    expect(cor('--cor-marca')).toBe('#3b2a20');
  });

  it('valor salvo que não é um tema cai no padrão', () => {
    localStorage.setItem(CHAVE_TEMA, 'roxo');
    servico().iniciar();
    expect(html.dataset['tema']).toBe('claro');
  });

  it('com o armazenamento bloqueado ainda troca o tema', () => {
    spyOn(localStorage, 'setItem').and.throwError('bloqueado');
    spyOn(localStorage, 'getItem').and.throwError('bloqueado');
    const s = servico();
    s.iniciar();
    s.definir('escuro');
    expect(html.dataset['tema']).toBe('escuro');
  });
});
