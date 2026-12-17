import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnDestroy } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

import { ConfigService } from '@core/services/config.service';
import { ItemMenu } from '@shared/components/header/header.component';

/** Menu principal do cabeçalho. O botão "Orçamento" fica à parte, no fim do cabeçalho. "Contato" é uma âncora da home. */
export const ITENS_MENU: ItemMenu[] = [
  { rotulo: 'Início', rota: '/' },
  { rotulo: 'Portfólio', rota: '/portfolio' },
  { rotulo: 'Mostruário', rota: '/mostruario' },
  { rotulo: 'Sobre', rota: '/sobre' },
  { rotulo: 'Contato', rota: '/', fragmento: 'contato' },
];

export const ACAO_ORCAMENTO: ItemMenu = { rotulo: 'Orçamento', rota: '/orcamento' };

export const FRASE_RODAPE = 'Móveis planejados feitos na nossa marcenaria, do desenho à instalação.';
export const ANO_COPYRIGHT = 2026;

/** A rota é a home? Só nela o cabeçalho começa transparente sobre o hero. */
export function rotaDaHome(url: string): boolean {
  const caminho = (url || '').split(/[?#]/)[0];
  return caminho === '' || caminho === '/' || caminho === '/inicio';
}

/** Casca da aplicação: link "pular para o conteúdo", cabeçalho fixo, a rota, rodapé e o botão de WhatsApp (num <aside>). */
@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
})
export class LayoutComponent implements OnDestroy {
  readonly itensMenu = ITENS_MENU;
  readonly acao = ACAO_ORCAMENTO;
  readonly frase = FRASE_RODAPE;
  readonly copyright: string;

  /** Menu do celular aberto: o botão de WhatsApp some enquanto isso. */
  menuAberto = false;
  sobreHero: boolean;

  private readonly navegacao: Subscription;

  constructor(readonly config: ConfigService, router: Router, @Inject(DOCUMENT) private readonly documento: Document) {
    this.copyright = `© ${ANO_COPYRIGHT} ${config.site.nome || ''}`.trim();
    this.sobreHero = rotaDaHome(router.url);
    this.navegacao = router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => (this.sobreHero = rotaDaHome(e.urlAfterRedirects)));
  }

  ngOnDestroy(): void {
    this.navegacao.unsubscribe();
  }

  /**
   * "Pular para o conteúdo": leva o foco ao <main>. Sem isso, o href="#conteudo" seria resolvido contra o <base href="/">
   * e levaria para a home.
   */
  pularParaConteudo(evento: Event): void {
    evento.preventDefault();
    const main = this.documento.getElementById('conteudo');
    if (main) {
      main.focus();
      main.scrollIntoView();
    }
  }
}
