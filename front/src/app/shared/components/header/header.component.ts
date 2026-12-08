import { DOCUMENT } from '@angular/common';
import { ChangeDetectorRef, Component, ElementRef, EventEmitter, HostListener, Inject, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';

import { ThemeService } from '@core/services/theme.service';
import { linkWhatsapp } from '@core/utils/contato.util';

export interface ItemMenu {
  rotulo: string;
  rota: string;
  /** Âncora dentro da página da rota (ex.: "contato"). */
  fragmento?: string;
}

/** Largura a partir da qual o menu fica aberto no cabeçalho (o mesmo $bp-lg dos estilos). */
const LARGURA_DESKTOP = 1024;
/** Rolagem (px) a partir da qual o cabeçalho transparente fica sólido. */
const LIMIAR_ROLAGEM = 8;

/**
 * Cabeçalho de uma linha: logo, menu no centro e, à direita, WhatsApp e orçamento. Abaixo de 1024px o menu vira hambúrguer e abre
 * em tela cheia (botão com aria-expanded; Esc fecha e devolve o foco). Com `sobreHero`, começa transparente e fica sólido ao rolar.
 */
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit, OnDestroy {
  @Input() marca = '';
  @Input() itens: ItemMenu[] = [];
  @Input() acao: ItemMenu | null = null;
  /** Link do WhatsApp (do config); vazio esconde o ícone. */
  @Input() whatsapp = '';
  /** Está sobre uma foto escura (hero da home): fundo transparente e texto claro até a página rolar. */
  @Input() sobreHero = false;
  /** Avisa quando o menu do celular abre ou fecha (a casca esconde o botão de WhatsApp enquanto ele está aberto). */
  @Output() menuAberto = new EventEmitter<boolean>();

  aberto = false;
  rolado = false;

  @ViewChild('botao') private botao?: ElementRef<HTMLButtonElement>;

  constructor(private readonly cdr: ChangeDetectorRef, private readonly temas: ThemeService, @Inject(DOCUMENT) private readonly documento: Document) {}

  get temaEscuro(): boolean {
    return this.temas.tema === 'escuro';
  }

  /** Diz o que o clique faz (o ícone é o mesmo recado: lua leva ao escuro, sol volta ao claro). */
  get rotuloTema(): string {
    return this.temaEscuro ? 'Ativar tema claro' : 'Ativar tema escuro';
  }

  alternarTema(): void {
    this.temas.alternar();
  }

  /** Sigla em destaque ("WL"), quando a marca começa por ela. */
  get destaque(): string {
    return /^WL(\s|$)/.test(this.marca || '') ? 'WL' : '';
  }

  get resto(): string {
    return (this.marca || '').slice(this.destaque.length);
  }

  get whatsappHref(): string {
    return linkWhatsapp(this.whatsapp);
  }

  get transparente(): boolean {
    return this.sobreHero && !this.rolado && !this.aberto;
  }

  ngOnInit(): void {
    this.aoRolar();
  }

  ngOnDestroy(): void {
    this.travarRolagem(false);
  }

  @HostListener('window:scroll')
  aoRolar(): void {
    this.rolado = typeof window !== 'undefined' && window.pageYOffset > LIMIAR_ROLAGEM;
  }

  @HostListener('window:resize')
  aoRedimensionar(): void {
    if (this.aberto && window.innerWidth >= LARGURA_DESKTOP) {
      this.fechar();
    }
  }

  alternar(): void {
    this.definir(!this.aberto);
  }

  fechar(): void {
    this.definir(false);
  }

  @HostListener('keydown.escape')
  aoEsc(): void {
    if (!this.aberto) {
      return;
    }
    this.fechar();
    if (this.botao) {
      this.botao.nativeElement.focus();
    }
  }

  private definir(aberto: boolean): void {
    if (aberto !== this.aberto) {
      this.travarRolagem(aberto);
    }
    this.aberto = aberto;
    this.menuAberto.emit(aberto);
    this.cdr.detectChanges();
  }

  /** Com o menu em tela cheia, a página atrás não rola. */
  private travarRolagem(travar: boolean): void {
    if (this.documento.body) {
      this.documento.body.style.overflow = travar ? 'hidden' : '';
    }
  }
}
