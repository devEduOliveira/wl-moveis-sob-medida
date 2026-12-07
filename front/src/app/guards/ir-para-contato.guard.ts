import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';

/** Não existe página de contato: `/contato` leva à seção "Fale com a gente" da home (âncora #contato). */
@Injectable({ providedIn: 'root' })
export class IrParaContatoGuard implements CanActivate {
  constructor(private readonly router: Router) {}

  canActivate(): UrlTree {
    return this.router.createUrlTree(['/inicio'], { fragment: 'contato' });
  }
}
