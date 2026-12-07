import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CoreModule } from '@core/core.module';

/** Módulo raiz: só liga o Core (uma vez), as rotas e o componente raiz. Telas ficam em features/ (carregadas sob demanda). */
@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule.withServerTransition({ appId: 'wl-moveis' }), CoreModule, AppRoutingModule],
  bootstrap: [AppComponent],
})
export class AppModule {}
