import { Component } from '@angular/core';

import { SeoService } from '@core/seo/seo.service';
import { ThemeService } from '@core/services/theme.service';

@Component({
  selector: 'app-root',
  template: '<app-layout></app-layout>',
})
export class AppComponent {
  constructor(tema: ThemeService, seo: SeoService) {
    tema.iniciar();
    seo.iniciar();
  }
}
