import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { ALTURA_CABECALHO } from '@core/config/layout.config';
import { imagemResponsiva } from '@core/utils/imagem.util';
import { Ambiente, Projeto } from '../models/projeto.model';
import { AMBIENTES, COMPARACOES, LEGENDA_COMPARACAO } from '../portfolio.conteudo';
import { ambienteValido, filtrarProjetos } from '../portfolio.utils';

/**
 * Portfólio: topo curto, os chips (fixos ao rolar) com a grade compacta de projetos (2 colunas no celular e no tablet,
 * 3 no desktop e 4 a partir de 1600px) e, embaixo da grade, o carrossel de antes e depois.
 * O filtro vive na URL (?ambiente=): os serviços da home abrem esta página já filtrada. Valor inválido = mostra todos.
 */
@Component({
  selector: 'app-portfolio-pagina',
  templateUrl: './portfolio-pagina.component.html',
  styleUrls: ['./portfolio-pagina.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioPaginaComponent {
  readonly ambientes = AMBIENTES;
  /** Pares ilustrativos de antes e depois. */
  readonly comparacoes = COMPARACOES;
  readonly legendaComparacao = LEGENDA_COMPARACAO;
  readonly ambiente$: Observable<Ambiente | null>;
  readonly projetos$: Observable<Projeto[]>;
  readonly foto = imagemResponsiva;

  @ViewChild('projetosRaiz') private projetosRaiz?: ElementRef<HTMLElement>;

  constructor(private readonly route: ActivatedRoute, private readonly router: Router, private readonly rolagem: ViewportScroller) {
    this.ambiente$ = this.route.queryParamMap.pipe(map((q) => ambienteValido(q.get('ambiente'))));
    this.projetos$ = this.ambiente$.pipe(map((a) => filtrarProjetos(a)));
  }

  /** Clicar no chip ativo limpa o filtro. */
  alternar(ambiente: Ambiente, atual: Ambiente | null): void {
    this.filtrar(atual === ambiente ? null : ambiente);
  }

  /**
   * Trocar o filtro não pode jogar a página para o topo (o router faz isso a cada navegação): volta para onde estava,
   * ou para o começo do grid se o visitante já tinha rolado além dele.
   */
  filtrar(ambiente: Ambiente | null): void {
    const antes = this.rolagem.getScrollPosition()[1];
    const raiz = this.projetosRaiz?.nativeElement;
    const inicioGrid = raiz ? raiz.getBoundingClientRect().top + antes - raiz.ownerDocument.documentElement.clientTop - ALTURA_CABECALHO : antes;
    this.router
      .navigate([], { relativeTo: this.route, queryParams: { ambiente }, queryParamsHandling: 'merge' })
      .then(() => this.rolagem.scrollToPosition([0, Math.min(antes, Math.max(0, inicioGrid))]));
  }

  trackSlug(_: number, p: Projeto): string {
    return p.slug;
  }
}
