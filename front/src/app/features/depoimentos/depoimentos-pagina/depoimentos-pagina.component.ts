import { ChangeDetectionStrategy, Component } from '@angular/core';

import { srcsetImagem } from '@core/utils/imagem.util';
import { DEPOIMENTOS_PAGINA } from '../depoimentos.conteudo';

@Component({
  selector: 'app-depoimentos-pagina',
  templateUrl: './depoimentos-pagina.component.html',
  styleUrls: ['./depoimentos-pagina.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DepoimentosPaginaComponent {
  readonly depoimentos = DEPOIMENTOS_PAGINA;
  readonly srcset = srcsetImagem;
}
