import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SEO_ROTAS } from '@core/seo/seo.rotas';
import { SharedModule } from '@shared/shared.module';
import { PortfolioPaginaComponent } from './portfolio-pagina/portfolio-pagina.component';
import { ProjetoPaginaComponent } from './projeto-pagina/projeto-pagina.component';
import { VideoProjetoComponent } from './video-projeto/video-projeto.component';
import { VisorProjetoComponent } from './visor-projeto/visor-projeto.component';

/** Portfólio (lista com filtro) e página do projeto, carregados sob demanda. Conteúdo local em portfolio.conteudo.ts. */
@NgModule({
  declarations: [PortfolioPaginaComponent, ProjetoPaginaComponent, VideoProjetoComponent, VisorProjetoComponent],
  imports: [
    SharedModule,
    RouterModule.forChild([
      { path: '', component: PortfolioPaginaComponent, data: { seo: SEO_ROTAS.portfolio } },
      { path: ':slug', component: ProjetoPaginaComponent },
    ]),
  ],
})
export class PortfolioModule {}
