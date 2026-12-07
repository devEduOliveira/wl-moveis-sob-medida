import { ChangeDetectionStrategy, Component } from '@angular/core';

import { srcsetImagem } from '@core/utils/imagem.util';
import { BLOCOS, INTRO, OFICINA } from './sobre.conteudo';

/** Sobre: texto legível (~65 caracteres por linha) em blocos que alternam foto e texto, e a oficina em galeria. Conteúdo estático. */
@Component({
  selector: 'app-sobre-pagina',
  templateUrl: './sobre-pagina.component.html',
  styleUrls: ['./sobre-pagina.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SobrePaginaComponent {
  readonly intro = INTRO;
  readonly blocos = BLOCOS;
  readonly oficina = OFICINA;
  readonly srcset = srcsetImagem;
}
