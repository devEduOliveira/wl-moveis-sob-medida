import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SharedModule } from '@shared/shared.module';
import { NaoEncontradaPaginaComponent } from './nao-encontrada-pagina/nao-encontrada-pagina.component';

/** Página 404, carregada sob demanda para qualquer endereço que não existe. */
@NgModule({
  declarations: [NaoEncontradaPaginaComponent],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: NaoEncontradaPaginaComponent }])],
})
export class NaoEncontradaModule {}
