import { Component, Input } from '@angular/core';

import { srcsetImagem } from '@core/utils/imagem.util';

/** Card de projeto: foto em 4:3 (com alt obrigatório e zoom leve no hover), ambiente, título e descrição. */
@Component({
  selector: 'app-card-projeto',
  templateUrl: './card-projeto.component.html',
  styleUrls: ['./card-projeto.component.scss'],
})
export class CardProjetoComponent {
  @Input() imagem = '';
  @Input() alt = '';
  @Input() ambiente = '';
  @Input() titulo = '';
  @Input() descricao = '';
  /** Largura que a foto ocupa na tela, para o navegador escolher o arquivo certo. */
  @Input() sizes = '(min-width: 1024px) 380px, (min-width: 576px) 50vw, 85vw';

  get srcset(): string {
    return srcsetImagem(this.imagem);
  }
}
