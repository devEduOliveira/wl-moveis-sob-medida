import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';

/** Os nomes têm de ser os mesmos do mapa `$temas` em styles/_tokens.scss. */
export const TEMAS = ['claro', 'escuro'] as const;
export type Tema = (typeof TEMAS)[number];

export const TEMA_PADRAO: Tema = 'claro';
export const CHAVE_TEMA = 'wl-tema';

/**
 * Troca o tema de cor pelo atributo `data-tema` do <html> e lembra a escolha no localStorage.
 * No servidor (prerender) não faz nada: a página sai no tema padrão, que é o do :root.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private atual: Tema = TEMA_PADRAO;

  constructor(@Inject(DOCUMENT) private readonly documento: Document, @Inject(PLATFORM_ID) private readonly plataforma: object) {}

  get tema(): Tema {
    return this.atual;
  }

  /** Aplica a escolha salva (ou o tema padrão). Chamado uma vez, ao iniciar o app. */
  iniciar(): void {
    this.aplicar(this.lerSalvo() || TEMA_PADRAO);
  }

  definir(tema: Tema): void {
    this.aplicar(tema);
    try {
      localStorage.setItem(CHAVE_TEMA, tema);
    } catch {
      // Armazenamento bloqueado ou cheio: o tema vale só até recarregar.
    }
  }

  alternar(): void {
    this.definir(this.atual === 'claro' ? 'escuro' : 'claro');
  }

  private aplicar(tema: Tema): void {
    this.atual = tema;
    if (isPlatformBrowser(this.plataforma)) {
      this.documento.documentElement.dataset['tema'] = tema;
    }
  }

  private lerSalvo(): Tema | null {
    if (!isPlatformBrowser(this.plataforma)) {
      return null;
    }
    try {
      const salvo = localStorage.getItem(CHAVE_TEMA);
      return TEMAS.find((t) => t === salvo) || null;
    } catch {
      return null;
    }
  }
}
