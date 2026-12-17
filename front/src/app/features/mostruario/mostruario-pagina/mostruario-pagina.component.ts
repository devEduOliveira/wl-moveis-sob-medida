import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';

import { ALTURA_CABECALHO } from '@core/config/layout.config';
import { srcsetImagem } from '@core/utils/imagem.util';
import { AVISO_AMOSTRAS, AVISO_PUXADORES, GRUPOS_MDF, PADROES_MDF, PUXADORES } from '../mostruario.conteudo';
import { GrupoMdf, GrupoPadroes, PadraoMdf } from '../mostruario.models';

export interface GrupoComPadroes extends GrupoPadroes {
  padroes: PadraoMdf[];
}

export type AbaMostruario = 'mdf' | 'puxadores';

/** As fotos dos puxadores só existem nestas larguras. */
const LARGURAS_PUXADOR = [480, 960];

export const ABAS: { id: AbaMostruario; rotulo: string }[] = [
  { id: 'mdf', rotulo: 'MDF' },
  { id: 'puxadores', rotulo: 'Puxadores' },
];

/** Padrões de MDF de cada grupo, na ordem do catálogo. */
export function agruparPadroes(grupos: GrupoPadroes[], padroes: PadraoMdf[]): GrupoComPadroes[] {
  return grupos.map((g) => ({ ...g, padroes: padroes.filter((p) => p.grupo === g.id) }));
}

/**
 * Mostruário em abas fixas (MDF e Puxadores). As duas usam o mesmo carrossel com foco, numa faixa de ponta a ponta,
 * com peça e ficha do mesmo tamanho; o MDF tem ainda um seletor segmentado de famílias.
 */
@Component({
  selector: 'app-mostruario-pagina',
  templateUrl: './mostruario-pagina.component.html',
  styleUrls: ['./mostruario-pagina.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MostruarioPaginaComponent {
  readonly aviso = AVISO_AMOSTRAS;
  readonly avisoPuxadores = AVISO_PUXADORES;
  readonly abas = ABAS;
  readonly grupos = agruparPadroes(GRUPOS_MDF, PADROES_MDF);
  readonly puxadores = PUXADORES;

  aba: AbaMostruario = 'mdf';
  grupo: GrupoMdf = 'unicolores';

  readonly srcsetPuxador = (src: string) => srcsetImagem(src, LARGURAS_PUXADOR);

  @ViewChild('conteudo') private conteudo?: ElementRef<HTMLElement>;

  constructor(private readonly cdr: ChangeDetectorRef, private readonly rolagem: ViewportScroller) {}

  abrir(aba: AbaMostruario): void {
    this.aba = aba;
    this.cdr.detectChanges();
    // Se as abas já estavam presas no topo, a aba nova começa do começo.
    const raiz = this.conteudo?.nativeElement;
    if (raiz && raiz.getBoundingClientRect().top < 0) {
      this.rolagem.scrollToPosition([0, raiz.getBoundingClientRect().top + this.rolagem.getScrollPosition()[1] - ALTURA_CABECALHO]);
    }
  }

  escolherGrupo(grupo: GrupoMdf): void {
    this.grupo = grupo;
  }

  aoTeclarAbas(e: KeyboardEvent): void {
    const passo = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!passo) {
      return;
    }
    e.preventDefault();
    const atual = this.abas.findIndex((a) => a.id === this.aba);
    const destino = this.abas[(atual + passo + this.abas.length) % this.abas.length].id;
    this.abrir(destino);
    (e.currentTarget as HTMLElement).querySelector<HTMLElement>('#aba-' + destino)?.focus();
  }
}
