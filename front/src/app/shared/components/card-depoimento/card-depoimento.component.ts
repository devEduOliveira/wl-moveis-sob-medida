import { Component, Input } from '@angular/core';

/** Card de depoimento: aspas decorativas, nota em estrelas (opcional), citação, autor e local/ambiente. */
@Component({
  selector: 'app-card-depoimento',
  templateUrl: './card-depoimento.component.html',
  styleUrls: ['./card-depoimento.component.scss'],
})
export class CardDepoimentoComponent {
  @Input() texto = '';
  @Input() autor = '';
  @Input() detalhe = '';
  /** Nota de 1 a 5; sem nota, não mostra estrelas. */
  @Input() nota: number | null = null;
}
