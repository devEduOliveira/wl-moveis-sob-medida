import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ConfigService } from '@core/services/config.service';
import { imagemResponsiva } from '@core/utils/imagem.util';
import {
  COMPARACOES,
  DEPOIMENTOS,
  HERO,
  FUNDO_ORCAMENTO,
  LEGENDA_COMPARACAO,
  PORTFOLIO,
  ROTA_ORCAMENTO,
  ROTA_PORTFOLIO,
  AMBIENTES_VITRINE,
} from './inicio.conteudo';

/** Home: hero, mural do portfólio, ambientes (levam ao portfólio filtrado), antes e depois, depoimentos, chamada final e contato. Conteúdo estático. */
@Component({
  selector: 'app-inicio-pagina',
  templateUrl: './inicio-pagina.component.html',
  styleUrls: ['./inicio-pagina.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InicioPaginaComponent {
  readonly hero = HERO;
  readonly portfolio = PORTFOLIO;
  readonly ambientes = AMBIENTES_VITRINE;
  readonly comparacoes = COMPARACOES;
  readonly legendaComparacao = LEGENDA_COMPARACAO;
  readonly depoimentos = DEPOIMENTOS;
  readonly fundoOrcamento = FUNDO_ORCAMENTO;
  readonly rotaOrcamento = ROTA_ORCAMENTO;
  readonly rotaPortfolio = ROTA_PORTFOLIO;
  readonly foto = imagemResponsiva;

  constructor(readonly config: ConfigService) {}
}
