import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SharedModule } from '@shared/shared.module';
import { InicioPaginaComponent } from './inicio-pagina/inicio-pagina.component';

/** Home estática, carregada sob demanda. A rota fica aqui mesmo (uma rota só). */
@NgModule({
  declarations: [InicioPaginaComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: InicioPaginaComponent }])],
})
export class InicioModule {}
