import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule, Optional, SkipSelf } from '@angular/core';
import { RouterModule } from '@angular/router';

import { ComponentesLayoutModule } from '@shared/componentes-layout.module';
import { httpInterceptorProviders } from './interceptors';
import { LayoutComponent } from './layout/layout.component';

/**
 * Importado SÓ pelo AppModule. Traz o HttpClient, os interceptors e o layout; os serviços do core são `providedIn: 'root'`.
 * Do shared, importa só o ComponentesLayoutModule, para o resto ir nos chunks lazy das páginas.
 */
@NgModule({
  declarations: [LayoutComponent],
  imports: [CommonModule, RouterModule, HttpClientModule, ComponentesLayoutModule],
  providers: [httpInterceptorProviders],
  exports: [LayoutComponent],
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule | null) {
    if (parentModule) {
      throw new Error('CoreModule já foi carregado: importe-o apenas no AppModule.');
    }
  }
}
