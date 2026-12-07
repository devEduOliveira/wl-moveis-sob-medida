import { Component, HostBinding, Input, ViewEncapsulation } from '@angular/core';

/** Chip de filtro (botão alternável): `<button app-chip-filtro [ativo]="x">Cozinha</button>`. Não filtra nada: só estado visual e aria-pressed. */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'button[app-chip-filtro]',
  template: '<ng-content></ng-content>',
  styleUrls: ['./chip-filtro.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ChipFiltroComponent {
  @Input() ativo = false;

  @HostBinding('class') readonly classe = 'chip';
  @HostBinding('class.chip--ativo') get classeAtivo(): boolean {
    return this.ativo;
  }
  @HostBinding('attr.aria-pressed') get pressed(): string {
    return this.ativo ? 'true' : 'false';
  }
  @HostBinding('attr.type') readonly tipo = 'button';
}
