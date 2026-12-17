import { Component, HostBinding, Input } from '@angular/core';

import { imagemResponsiva, ImagemResponsiva } from '@core/utils/imagem.util';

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
  /** 1 quando o título da seção é o título da página (o único H1 dela). */
  @Input() nivel: 1 | 2 = 2;
  /** Rótulo pequeno em maiúsculas acima do título (ex.: "Portfólio"). */
  @Input() rotulo = '';
  /** No máximo um parágrafo curto, sob o título. */
  @Input() texto = '';
  /** `id` da seção, para links de âncora (ex.: "contato"). */
  @Input() ancora = '';
  /** "lado": cabeçalho à esquerda e conteúdo à direita no desktop. "centro": cabeçalho centralizado. */
  @Input() layout: 'topo' | 'lado' | 'centro' = 'topo';
  /** Metade da altura: menos respiro em cima e embaixo. */
  @Input() compacta = false;
  /** Título menor e menos respiro vertical (ex.: depoimentos). */
  @Input() discreta = false;
  /** A foto de fundo se move um pouco enquanto a página rola. */
  @Input() parallax = false;
  /** Foto de fundo decorativa (caminho `assets/img/<nome>-960.webp`). */
  @Input() imagem = '';

  @HostBinding('class') get classe(): string {
    return (
      'secao--' +
      this.variante +
      (this.imagem ? ' secao--com-imagem' : '') +
      (this.compacta ? ' secao--compacta' : '') +
      (this.discreta ? ' secao--discreta' : '') +
      (this.parallax ? ' secao--parallax' : '')
    );
  }

  get foto(): ImagemResponsiva {
    return imagemResponsiva(this.imagem);
  }
}
