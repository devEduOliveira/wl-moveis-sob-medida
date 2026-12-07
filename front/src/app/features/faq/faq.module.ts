import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SharedModule } from '@shared/shared.module';
import { FaqPaginaComponent } from './faq-pagina/faq-pagina.component';

/** Perguntas frequentes, carregado sob demanda. Conteúdo estático em faq.conteudo.ts. */
@NgModule({
  declarations: [FaqPaginaComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: FaqPaginaComponent }])],
})
export class FaqModule {}
