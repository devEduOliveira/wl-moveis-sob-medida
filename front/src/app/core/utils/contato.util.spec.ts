import { digitosComPais, linkTel, linkWhatsapp, somenteDigitos, usuarioInstagram } from './contato.util';

describe('contato.util', () => {
  it('somenteDigitos remove formatação', () => {
    expect(somenteDigitos('(21) 98888-7777')).toBe('21988887777');
    expect(somenteDigitos(null)).toBe('');
    expect(somenteDigitos(undefined)).toBe('');
  });

  it('digitosComPais acrescenta 55 só quando falta', () => {
    expect(digitosComPais('(21) 98888-7777')).toBe('5521988887777');
    expect(digitosComPais('2188887777')).toBe('552188887777');
    expect(digitosComPais('+55 21 98888-7777')).toBe('5521988887777');
    expect(digitosComPais('')).toBe('');
  });

  it('linkTel monta tel: ou vazio', () => {
    expect(linkTel('(21) 98888-7777')).toBe('tel:+5521988887777');
    expect(linkTel('')).toBe('');
  });

  it('linkWhatsapp aceita URL wa.me ou número', () => {
    expect(linkWhatsapp('https://wa.me/5521988887777')).toBe('https://wa.me/5521988887777');
    expect(linkWhatsapp('(21) 98888-7777')).toBe('https://wa.me/5521988887777');
    expect(linkWhatsapp(undefined)).toBe('');
  });
});

describe('usuarioInstagram', () => {
  it('tira o @usuario da URL do perfil', () => {
    expect(usuarioInstagram('https://www.instagram.com/wl.moveis/')).toBe('@wl.moveis');
    expect(usuarioInstagram('https://instagram.com/wl_moveis?igsh=1')).toBe('@wl_moveis');
  });

  it('devolve vazio quando não é um perfil', () => {
    expect(usuarioInstagram('')).toBe('');
    expect(usuarioInstagram(null)).toBe('');
    expect(usuarioInstagram('https://exemplo.com/perfil')).toBe('');
  });
});
