import { Component, HostBinding, Input, ViewEncapsulation } from '@angular/core';

export type BotaoVariante = 'primario' | 'secundario' | 'link';
export type BotaoTamanho = 'p' | 'm' | 'g';

/** Botão ou link com aparência de botão: `<button app-botao variante="primario" tamanho="m">`. Só estilo; o clique é do elemento. */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[app-botao], a[app-botao]',
  template: '<ng-content></ng-content>',
  styleUrls: ['./botao.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class BotaoComponent {
  @Input() variante: BotaoVariante = 'primario';
  @Input() tamanho: BotaoTamanho = 'm';

  @HostBinding('class')
  get classes(): string {
    return `botao botao--${this.variante} botao--${this.tamanho}`;
  }
}
