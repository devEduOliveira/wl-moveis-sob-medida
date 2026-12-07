import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { TipoPuxador } from '../mostruario.models';

/** Desenho de um puxador sobre uma porta de MDF (vista de frente). Decorativo: o nome e o acabamento vêm do texto ao lado. */
@Component({
  selector: 'app-puxador-ilustracao',
  templateUrl: './puxador-ilustracao.component.html',
  styleUrls: ['./puxador-ilustracao.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PuxadorIlustracaoComponent {
  @Input() tipo: TipoPuxador = 'alca';
  /** Cor do acabamento (hex). */
  @Input() cor = '#BFC1C3';
}
