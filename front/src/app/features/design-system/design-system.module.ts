import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SharedModule } from '@shared/shared.module';
import { DesignSystemPaginaComponent } from './design-system-pagina/design-system-pagina.component';

/** Página /design-system (lazy, noindex, fora de routes.txt). Só mostra tokens e componentes do SharedModule. */
@NgModule({
  declarations: [DesignSystemPaginaComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: DesignSystemPaginaComponent }])],
})
export class DesignSystemModule {}
