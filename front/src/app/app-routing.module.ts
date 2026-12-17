import { isPlatformBrowser, ViewportScroller } from '@angular/common';
import { Inject, NgModule, PLATFORM_ID } from '@angular/core';
import { NavigationStart, Router, RouterModule, Routes, Scroll } from '@angular/router';

import { SEO_ROTAS } from './core/seo/seo.rotas';
import { IrParaContatoGuard } from './guards/ir-para-contato.guard';

const routes: Routes = [
  // A home mora em `/`. `/inicio` continua funcionando (links antigos), mas redireciona e tem canonical para `/`.
  {
    path: '',
    pathMatch: 'full',
    loadChildren: () => import('./features/inicio/inicio.module').then((m) => m.InicioModule),
    data: { seo: SEO_ROTAS.inicio },
  },
  { path: 'inicio', pathMatch: 'full', redirectTo: '' },
  // O SEO do portfólio fica nas rotas filhas (a lista tem o seu; cada projeto monta o dele).
  { path: 'portfolio', loadChildren: () => import('./features/portfolio/portfolio.module').then((m) => m.PortfolioModule) },
  {
    path: 'depoimentos',
    loadChildren: () => import('./features/depoimentos/depoimentos.module').then((m) => m.DepoimentosModule),
    data: { seo: SEO_ROTAS.depoimentos },
  },
  { path: 'faq', loadChildren: () => import('./features/faq/faq.module').then((m) => m.FaqModule), data: { seo: SEO_ROTAS.faq } },
  { path: 'sobre', loadChildren: () => import('./features/sobre/sobre.module').then((m) => m.SobreModule), data: { seo: SEO_ROTAS.sobre } },
  { path: 'contato', canActivate: [IrParaContatoGuard], children: [] },
  {
    path: 'orcamento',
    loadChildren: () => import('./features/orcamento/orcamento.module').then((m) => m.OrcamentoModule),
    data: { seo: SEO_ROTAS.orcamento },
  },
  {
    path: 'mostruario',
    loadChildren: () => import('./features/mostruario/mostruario.module').then((m) => m.MostruarioModule),
    data: { seo: SEO_ROTAS.mostruario },
  },
  { path: 'design-system', loadChildren: () => import('./features/design-system/design-system.module').then((m) => m.DesignSystemModule) },
  // Endereço inexistente: página 404 de verdade (o prerender de /404 vira o 404.html da hospedagem).
  {
    path: '**',
    loadChildren: () => import('./features/nao-encontrada/nao-encontrada.module').then((m) => m.NaoEncontradaModule),
    data: { seo: SEO_ROTAS.naoEncontrada },
  },
];

/** Altura do cabeçalho fixo (--altura-header), descontada ao rolar até uma âncora. */
const ALTURA_CABECALHO = 72;

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      initialNavigation: 'enabled',
      anchorScrolling: 'enabled',
      scrollPositionRestoration: 'enabled',
      scrollOffset: [0, ALTURA_CABECALHO],
      // Clicar em "Contato" já estando em /#contato rola de novo até a seção.
      onSameUrlNavigation: 'reload',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {
  constructor(router: Router, rolagem: ViewportScroller, @Inject(PLATFORM_ID) plataforma: object) {
    if (!isPlatformBrowser(plataforma)) {
      return;
    }
    router.events.subscribe((e) => {
      if (e instanceof NavigationStart) {
        // Suave só para âncoras: voltar ao topo ao trocar de página continua imediato.
        document.documentElement.style.scrollBehavior = e.url.indexOf('#') >= 0 ? 'smooth' : 'auto';
      } else if (e instanceof Scroll && e.anchor) {
        // A página da âncora pode ser carregada sob demanda: rola de novo depois que ela for desenhada.
        const ancora = e.anchor;
        setTimeout(() => rolagem.scrollToAnchor(ancora), 100);
      }
    });
  }
}
