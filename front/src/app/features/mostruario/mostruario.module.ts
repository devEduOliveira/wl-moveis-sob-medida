import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SharedModule } from '@shared/shared.module';
import { AmostraMdfComponent } from './amostra-mdf/amostra-mdf.component';
import { MostruarioPaginaComponent } from './mostruario-pagina/mostruario-pagina.component';

/** Mostruário (MDF e puxadores), carregado sob demanda. O conteúdo vem de mostruario.conteudo.ts. */
@NgModule({
  declarations: [MostruarioPaginaComponent, AmostraMdfComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: MostruarioPaginaComponent }])],
})
export class MostruarioModule {}
