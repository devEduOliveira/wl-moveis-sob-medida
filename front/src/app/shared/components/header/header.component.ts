import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Inject,
  Input,
  NgZone,
  OnDestroy,
  OnInit,
  Output,
  PLATFORM_ID,
  ViewChild,
} from '@angular/core';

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
 * em tela cheia (botão com aria-expanded). Com o menu aberto, o Tab circula só dentro do cabeçalho e o Esc fecha de qualquer
 * lugar da página, devolvendo o foco ao botão. Com `sobreHero`, começa transparente e fica sólido ao rolar.
 * A rolagem é ouvida fora da zona do Angular (ouvinte passivo): a detecção de mudanças só roda quando o limiar é cruzado.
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

  private removerRolagem?: () => void;

  constructor(
    private readonly cdr: ChangeDetectorRef,
    private readonly temas: ThemeService,
    private readonly zona: NgZone,
    private readonly host: ElementRef<HTMLElement>,
    @Inject(DOCUMENT) private readonly documento: Document,
    @Inject(PLATFORM_ID) private readonly plataforma: object
  ) {}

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
    if (isPlatformBrowser(this.plataforma)) {
      const fn = () => {
        const antes = this.rolado;
        this.aoRolar();
        if (this.rolado !== antes) {
          this.cdr.detectChanges();
        }
      };
      this.zona.runOutsideAngular(() => window.addEventListener('scroll', fn, { passive: true }));
      this.removerRolagem = () => window.removeEventListener('scroll', fn);
    }
  }

  ngOnDestroy(): void {
    this.removerRolagem?.();
    this.documento.removeEventListener('keydown', this.prenderFoco);
    this.travarRolagem(false);
  }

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

  @HostListener('document:keydown.escape')
  aoEsc(): void {
    if (!this.aberto) {
      return;
    }
    this.fechar();
    if (this.botao) {
      this.botao.nativeElement.focus();
    }
  }

  /** Com o menu em tela cheia aberto, o Tab dá a volta dentro do cabeçalho em vez de ir para a página escondida atrás. */
  private readonly prenderFoco = (e: KeyboardEvent): void => {
    if (e.key !== 'Tab') {
      return;
    }
    const focaveis = Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).filter(
      (el) => el.getClientRects().length > 0
    );
    if (!focaveis.length) {
      return;
    }
    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];
    const ativo = this.documento.activeElement as HTMLElement | null;
    const dentro = !!ativo && this.host.nativeElement.contains(ativo);
    if (!dentro || (e.shiftKey && ativo === primeiro) || (!e.shiftKey && ativo === ultimo)) {
      e.preventDefault();
      (e.shiftKey ? ultimo : primeiro).focus();
    }
  };

  private definir(aberto: boolean): void {
    if (aberto !== this.aberto) {
      this.travarRolagem(aberto);
      if (aberto) {
        this.documento.addEventListener('keydown', this.prenderFoco);
      } else {
        this.documento.removeEventListener('keydown', this.prenderFoco);
      }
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
