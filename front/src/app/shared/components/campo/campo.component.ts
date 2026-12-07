import { Component, Input, ViewEncapsulation } from '@angular/core';

/**
 * Campo de formulário: rótulo + controle projetado (input, textarea, select, checkbox, upload) + ajuda + erro.
 * O controle recebe `appControleCampo` e o mesmo id informado em `controleId` aqui.
 */
@Component({
  selector: 'app-campo',
  templateUrl: './campo.component.html',
  styleUrls: ['./campo.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class CampoComponent {
  @Input() controleId = '';
  @Input() rotulo = '';
  @Input() ajuda = '';
  @Input() erro = '';
  /** `caixa` põe o rótulo ao lado do checkbox. */
  @Input() tipo: 'padrao' | 'caixa' = 'padrao';

  get idAjuda(): string {
    return this.controleId + '-ajuda';
  }

  get idErro(): string {
    return this.controleId + '-erro';
  }
}
