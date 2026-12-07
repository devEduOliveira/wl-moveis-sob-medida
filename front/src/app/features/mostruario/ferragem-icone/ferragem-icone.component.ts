import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { IconeFerragem } from '../mostruario.models';

/** Pictograma de traço de cada ferragem (dobradiças em vista de cima, corrediças e outros em perfil). Decorativo. */
@Component({
  selector: 'app-ferragem-icone',
  templateUrl: './ferragem-icone.component.html',
  styleUrls: ['./ferragem-icone.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FerragemIconeComponent {
  @Input() icone: IconeFerragem = 'dobradica-reta';
}
