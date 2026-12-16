import { Component, OnDestroy, OnInit } from '@angular/core';
import { Meta } from '@angular/platform-browser';

import { CONTRASTE_AA, razaoContraste } from '@core/utils/contraste';
import { BotaoTamanho, BotaoVariante } from '@shared/components/botao/botao.component';
import { ItemMenu } from '@shared/components/header/header.component';

export interface TokenCor {
  nome: string;
  valor: string;
  classe: string;
}

/** Cores do design system (espelho de src/styles/_tokens.scss, só para exibir na página). */
const COR_TEXTO = '#1E1A17';
const COR_DESTAQUE = '#B08D57';
const COR_DESTAQUE_HOVER = '#967544';

@Component({
  selector: 'app-design-system-pagina',
  templateUrl: './design-system-pagina.component.html',
  styleUrls: ['./design-system-pagina.component.scss'],
})
export class DesignSystemPaginaComponent implements OnInit, OnDestroy {
  readonly cores: TokenCor[] = [
    { nome: '--cor-fundo', valor: '#F7F4EF', classe: 'fundo' },
    { nome: '--cor-fundo-alt', valor: '#EDE6DC', classe: 'fundo-alt' },
    { nome: '--cor-texto', valor: COR_TEXTO, classe: 'texto' },
    { nome: '--cor-texto-sec', valor: '#6B625A', classe: 'texto-sec' },
    { nome: '--cor-marca', valor: '#3B2A20', classe: 'marca' },
    { nome: '--cor-destaque', valor: COR_DESTAQUE, classe: 'destaque' },
    { nome: '--cor-destaque-hover', valor: COR_DESTAQUE_HOVER, classe: 'destaque-hover' },
    { nome: '--cor-borda', valor: '#D9D0C3', classe: 'borda' },
    { nome: '--cor-erro', valor: '#9B2C1F', classe: 'erro' },
  ];
  readonly espacos = [1, 2, 3, 4, 5, 6, 7, 8];
  readonly breakpoints = [
    { nome: '$bp-sm', valor: '576px', uso: 'celular grande' },
    { nome: '$bp-md', valor: '768px', uso: 'tablet' },
    { nome: '$bp-lg', valor: '1024px', uso: 'desktop: o header troca o hambúrguer pelo menu aberto' },
    { nome: '$bp-xl', valor: '1280px', uso: 'desktop largo' },
  ];
  readonly variantes: BotaoVariante[] = ['primario', 'secundario', 'link'];
  readonly tamanhos: BotaoTamanho[] = ['p', 'm', 'g'];
  readonly itensMenu: ItemMenu[] = [
    { rotulo: 'Início', rota: '/inicio' },
    { rotulo: 'Portfólio', rota: '/portfolio' },
    { rotulo: 'Contato', rota: '/contato' },
  ];
  readonly imagem = 'assets/img/portfolio/closet-aberto/closet-amadeirado-led-01-960.webp';
  readonly ambientes = ['Cozinha', 'Closet', 'Sala'];
  ambienteAtivo = 'Cozinha';

  /** Razão medida do hover contra o texto do botão primário, e do dourado de repouso. */
  readonly razaoHover = razaoContraste(COR_DESTAQUE_HOVER, COR_TEXTO);
  readonly razaoRepouso = razaoContraste(COR_DESTAQUE, COR_TEXTO);
  readonly minimoAA = CONTRASTE_AA;

  constructor(private readonly meta: Meta) {}

  get razaoHoverTexto(): string {
    return this.razaoHover.toFixed(2) + ':1';
  }

  get razaoRepousoTexto(): string {
    return this.razaoRepouso.toFixed(2) + ':1';
  }

  get hoverReprovaAA(): boolean {
    return this.razaoHover < this.minimoAA;
  }

  ngOnInit(): void {
    this.meta.updateTag({ name: 'robots', content: 'noindex' });
  }

  ngOnDestroy(): void {
    this.meta.removeTag('name="robots"');
  }

  escolher(ambiente: string): void {
    this.ambienteAtivo = ambiente;
  }
}
