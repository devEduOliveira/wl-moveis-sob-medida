import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SharedModule } from '@shared/shared.module';
import { AmostraMdfComponent } from './amostra-mdf/amostra-mdf.component';
import { FerragemIconeComponent } from './ferragem-icone/ferragem-icone.component';
import { MostruarioPaginaComponent } from './mostruario-pagina/mostruario-pagina.component';
import { PuxadorIlustracaoComponent } from './puxador-ilustracao/puxador-ilustracao.component';

/** Mostruário (MDF, puxadores e ferragens), carregado sob demanda. O conteúdo vem de mostruario.conteudo.ts. */
@NgModule({
  declarations: [MostruarioPaginaComponent, AmostraMdfComponent, PuxadorIlustracaoComponent, FerragemIconeComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: MostruarioPaginaComponent }])],
})
export class MostruarioModule {}
