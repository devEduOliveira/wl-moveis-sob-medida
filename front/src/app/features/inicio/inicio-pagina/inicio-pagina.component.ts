import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ConfigService } from '@core/services/config.service';
import { srcsetImagem } from '@core/utils/imagem.util';
import { ANTES_DEPOIS, DEPOIMENTOS, HERO, OFICINA, PORTFOLIO, ROTA_ORCAMENTO, ROTA_PORTFOLIO, SERVICOS } from './inicio.conteudo';

/** Home: hero, prévia do portfólio, serviços (levam ao portfólio filtrado), antes e depois, depoimentos, chamada final e contato. Conteúdo estático. */
@Component({
  selector: 'app-inicio-pagina',
  templateUrl: './inicio-pagina.component.html',
  styleUrls: ['./inicio-pagina.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InicioPaginaComponent {
  readonly hero = HERO;
  readonly portfolio = PORTFOLIO;
  readonly servicos = SERVICOS;
  readonly antesDepois = ANTES_DEPOIS;
  readonly depoimentos = DEPOIMENTOS;
  readonly oficina = OFICINA;
  readonly rotaOrcamento = ROTA_ORCAMENTO;
  readonly rotaPortfolio = ROTA_PORTFOLIO;
  readonly srcset = srcsetImagem;

  constructor(readonly config: ConfigService) {}
}
