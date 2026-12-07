import { Component, HostBinding, Input } from '@angular/core';

import { srcsetImagem } from '@core/utils/imagem.util';

export type SecaoVariante = 'padrao' | 'alternada' | 'destaque';

/**
 * Seção de página, de ponta a ponta (full-bleed) com o conteúdo dentro do container: padrão (--cor-fundo),
 * alternada (--cor-fundo-alt) ou destaque (--cor-marca). Todas têm o mesmo respiro vertical.
 * Com `imagem`, a foto vira fundo decorativo sob um véu escuro (a seção deve ser `destaque`).
 */
@Component({
  selector: 'app-secao',
  templateUrl: './secao.component.html',
  styleUrls: ['./secao.component.scss'],
})
export class SecaoComponent {
  @Input() variante: SecaoVariante = 'padrao';
  @Input() titulo = '';
  /** Rótulo pequeno em maiúsculas acima do título (ex.: "01 — Portfólio"). */
  @Input() rotulo = '';
  /** No máximo um parágrafo curto, sob o título. */
  @Input() texto = '';
  /** `id` da seção, para links de âncora (ex.: "contato"). */
  @Input() ancora = '';
  /** "lado": cabeçalho à esquerda e conteúdo à direita no desktop. */
  @Input() layout: 'topo' | 'lado' = 'topo';
  /** Foto de fundo decorativa (caminho `assets/img/<nome>-960.webp`). */
  @Input() imagem = '';

  @HostBinding('class') get classe(): string {
    return 'secao--' + this.variante + (this.imagem ? ' secao--com-imagem' : '');
  }

  get srcset(): string {
    return srcsetImagem(this.imagem);
  }
}
