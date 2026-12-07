import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SharedModule } from '@shared/shared.module';
import { CarrosselAntesDepoisComponent } from './carrossel-antes-depois/carrossel-antes-depois.component';
import { GaleriaLightboxComponent } from './galeria-lightbox/galeria-lightbox.component';
import { PortfolioPaginaComponent } from './portfolio-pagina/portfolio-pagina.component';
import { ProjetoPaginaComponent } from './projeto-pagina/projeto-pagina.component';
import { VideoProjetoComponent } from './video-projeto/video-projeto.component';

/** Portfólio (lista com filtro) e página do projeto, carregados sob demanda. Conteúdo local em portfolio.conteudo.ts. */
@NgModule({
  declarations: [PortfolioPaginaComponent, ProjetoPaginaComponent, VideoProjetoComponent, GaleriaLightboxComponent, CarrosselAntesDepoisComponent],
  imports: [
    SharedModule,
    RouterModule.forChild([
      { path: '', component: PortfolioPaginaComponent },
      { path: ':slug', component: ProjetoPaginaComponent },
    ]),
  ],
})
export class PortfolioModule {}
