import { Component } from '@angular/core';

/** Selo com o ambiente (ex.: Cozinha, Closet). O texto vem por projeção. */
@Component({
  selector: 'app-badge-ambiente',
  template: '<ng-content></ng-content>',
  styleUrls: ['./badge-ambiente.component.scss'],
})
export class BadgeAmbienteComponent {}
