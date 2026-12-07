import { Component, Input } from '@angular/core';

/** Card de material: amostra (com alt obrigatório), nome e descrição curta. */
@Component({
  selector: 'app-card-material',
  templateUrl: './card-material.component.html',
  styleUrls: ['./card-material.component.scss'],
})
export class CardMaterialComponent {
  @Input() imagem = '';
  @Input() alt = '';
  @Input() nome = '';
  @Input() descricao = '';
}
