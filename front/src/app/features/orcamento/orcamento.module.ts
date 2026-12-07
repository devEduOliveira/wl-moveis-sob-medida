import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SharedModule } from '@shared/shared.module';
import { OrcamentoPaginaComponent } from './orcamento-pagina/orcamento-pagina.component';

/** Orçamento online (formulário reativo com upload de fotos), carregado sob demanda. */
@NgModule({
  declarations: [OrcamentoPaginaComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: OrcamentoPaginaComponent }])],
})
export class OrcamentoModule {}
