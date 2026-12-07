import { Injectable } from '@angular/core';

import { ConfigService } from '../services/config.service';

const CHAVE_TOKEN = 'token';

/** Sessão do usuário (versão mínima: o token fica em sessionStorage). Troque pelo fluxo de login real (OAuth/OIDC) do projeto. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private config: ConfigService) {}

  get token(): string | null {
    // No servidor (prerender) não existe sessionStorage: sem sessão.
    return typeof sessionStorage === 'undefined' ? null : sessionStorage.getItem(CHAVE_TOKEN);
  }

  entrar(token: string): void {
    sessionStorage.setItem(CHAVE_TOKEN, token);
  }

  sair(): void {
    sessionStorage.removeItem(CHAVE_TOKEN);
  }

  /** Sem autenticação obrigatória no ambiente (desenvolvimento), qualquer um passa. */
  estaAutenticado(): boolean {
    return !this.config.autenticacaoObrigatoria || this.token !== null;
  }
}
