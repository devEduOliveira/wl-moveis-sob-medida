import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SharedModule } from '@shared/shared.module';
import { SobrePaginaComponent } from './sobre-pagina/sobre-pagina.component';

/** Página Sobre, carregada sob demanda. A rota fica aqui mesmo (uma rota só). */
@NgModule({
  declarations: [SobrePaginaComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: SobrePaginaComponent }])],
})
export class SobreModule {}
