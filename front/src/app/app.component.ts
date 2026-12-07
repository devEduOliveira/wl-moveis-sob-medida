import { Component } from '@angular/core';

import { ThemeService } from '@core/services/theme.service';

@Component({
  selector: 'app-root',
  template: '<app-layout></app-layout>',
})
export class AppComponent {
  constructor(tema: ThemeService) {
    tema.iniciar();
  }
}
