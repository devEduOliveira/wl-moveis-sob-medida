import { ConfigService } from '../services/config.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  const config = (obrigatoria: boolean) => ({ autenticacaoObrigatoria: obrigatoria }) as ConfigService;

  beforeEach(() => sessionStorage.clear());
  afterEach(() => sessionStorage.clear());

  it('não tem token no começo e guarda e remove o token da sessão', () => {
    const auth = new AuthService(config(true));
    expect(auth.token).toBeNull();
    auth.entrar('abc');
    expect(auth.token).toBe('abc');
    expect(sessionStorage.getItem('token')).toBe('abc');
    auth.sair();
    expect(auth.token).toBeNull();
    expect(sessionStorage.getItem('token')).toBeNull();
  });

  it('com autenticação obrigatória só está autenticado com token', () => {
    const auth = new AuthService(config(true));
    expect(auth.estaAutenticado()).toBeFalse();
    auth.entrar('abc');
    expect(auth.estaAutenticado()).toBeTrue();
  });

  it('sem autenticação obrigatória (desenvolvimento) qualquer um passa', () => {
    expect(new AuthService(config(false)).estaAutenticado()).toBeTrue();
  });
});
