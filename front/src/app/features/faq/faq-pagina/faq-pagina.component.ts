import { ChangeDetectionStrategy, Component } from '@angular/core';

import { FAQ_ITENS } from '../faq.conteudo';

@Component({
  selector: 'app-faq-pagina',
  templateUrl: './faq-pagina.component.html',
  styleUrls: ['./faq-pagina.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqPaginaComponent {
  readonly itens = FAQ_ITENS;
}
