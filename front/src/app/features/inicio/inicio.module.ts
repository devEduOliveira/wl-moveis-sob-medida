import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SharedModule } from '@shared/shared.module';
import { CarrosselDepoimentosComponent } from './carrossel-depoimentos/carrossel-depoimentos.component';
import { InicioPaginaComponent } from './inicio-pagina/inicio-pagina.component';
import { VitrineServicosComponent } from './vitrine-servicos/vitrine-servicos.component';

/** Home estática, carregada sob demanda. A rota fica aqui mesmo (uma rota só). */
@NgModule({
  declarations: [InicioPaginaComponent, VitrineServicosComponent, CarrosselDepoimentosComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: InicioPaginaComponent }])],
})
export class InicioModule {}
