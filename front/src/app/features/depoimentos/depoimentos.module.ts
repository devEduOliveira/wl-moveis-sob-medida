import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SharedModule } from '@shared/shared.module';
import { DepoimentosPaginaComponent } from './depoimentos-pagina/depoimentos-pagina.component';

/** Depoimentos de clientes, carregado sob demanda. Conteúdo estático em depoimentos.conteudo.ts. */
@NgModule({
  declarations: [DepoimentosPaginaComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: DepoimentosPaginaComponent }])],
})
export class DepoimentosModule {}
