import { isPlatformBrowser, ViewportScroller } from '@angular/common';
import { Inject, NgModule, PLATFORM_ID } from '@angular/core';
import { NavigationStart, Router, RouterModule, Routes, Scroll } from '@angular/router';

import { IrParaContatoGuard } from './guards/ir-para-contato.guard';

const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'inicio' },
  { path: 'inicio', loadChildren: () => import('./features/inicio/inicio.module').then((m) => m.InicioModule) },
  { path: 'portfolio', loadChildren: () => import('./features/portfolio/portfolio.module').then((m) => m.PortfolioModule) },
  { path: 'depoimentos', loadChildren: () => import('./features/depoimentos/depoimentos.module').then((m) => m.DepoimentosModule) },
  { path: 'faq', loadChildren: () => import('./features/faq/faq.module').then((m) => m.FaqModule) },
  { path: 'sobre', loadChildren: () => import('./features/sobre/sobre.module').then((m) => m.SobreModule) },
  { path: 'contato', canActivate: [IrParaContatoGuard], children: [] },
  { path: 'orcamento', loadChildren: () => import('./features/orcamento/orcamento.module').then((m) => m.OrcamentoModule) },
  { path: 'mostruario', loadChildren: () => import('./features/mostruario/mostruario.module').then((m) => m.MostruarioModule) },
  { path: 'design-system', loadChildren: () => import('./features/design-system/design-system.module').then((m) => m.DesignSystemModule) },
  { path: '**', redirectTo: 'inicio' },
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
      // Clicar em "Contato" já estando em /inicio#contato rola de novo até a seção.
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
