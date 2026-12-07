import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule, Optional, SkipSelf } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SharedModule } from '@shared/shared.module';
import { httpInterceptorProviders } from './interceptors';
import { LayoutComponent } from './layout/layout.component';

/** Importado SÓ pelo AppModule. Traz o HttpClient, os interceptors e o layout; os serviços do core são `providedIn: 'root'`. */
@NgModule({
  declarations: [LayoutComponent],
  imports: [CommonModule, RouterModule, HttpClientModule, SharedModule],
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
