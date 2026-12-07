import { Component, Input } from '@angular/core';

/** Componente de apresentação reutilizável: mensagem para lista sem itens. Só recebe dados por @Input. */
@Component({
  selector: 'app-estado-vazio',
  template: '<p class="vazio">{{ mensagem }}</p>',
  styleUrls: ['./estado-vazio.component.scss'],
})
export class EstadoVazioComponent {
  @Input() mensagem = 'Nada por aqui ainda.';
}
