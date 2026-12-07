import { Component, Input } from '@angular/core';

import { srcsetImagem } from '@core/utils/imagem.util';

/** Card de serviço: foto pequena no topo (com alt obrigatório), título, descrição e o link "Ver projetos" (leva à rota, com `queryParams` se houver). A altura acompanha o conteúdo. */
@Component({
  selector: 'app-card-servico',
  templateUrl: './card-servico.component.html',
  styleUrls: ['./card-servico.component.scss'],
})
export class CardServicoComponent {
  @Input() imagem = '';
  @Input() alt = '';
  @Input() titulo = '';
  @Input() descricao = '';
  /** Rota de destino (o portfólio já filtrado pelo ambiente). */
  @Input() rota: string | any[] = '/portfolio';
  @Input() queryParams: Record<string, string> | null = null;
  @Input() sizes = '(min-width: 1024px) 45vw, 100vw';

  get srcset(): string {
    return srcsetImagem(this.imagem);
  }
}
