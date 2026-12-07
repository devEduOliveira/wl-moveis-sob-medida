import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, HostListener, Input, ViewChild } from '@angular/core';

import { srcsetImagem } from '@core/utils/imagem.util';
import { Imagem } from '../models/projeto.model';

/** Galeria de fotos em grade; cada foto é um botão que abre o lightbox (Esc fecha, setas navegam, foco volta ao botão). */
@Component({
  selector: 'app-galeria-lightbox',
  templateUrl: './galeria-lightbox.component.html',
  styleUrls: ['./galeria-lightbox.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GaleriaLightboxComponent {
  @Input() fotos: Imagem[] = [];
  readonly srcset = srcsetImagem;
  indice: number | null = null;
  private origem: HTMLElement | null = null;
  @ViewChild('fechar') private fechar?: ElementRef<HTMLButtonElement>;

  constructor(private readonly cdr: ChangeDetectorRef) {}

  get aberto(): boolean {
    return this.indice !== null;
  }

  get atual(): Imagem | null {
    return this.indice === null ? null : this.fotos[this.indice];
  }

  abrir(i: number, botao: HTMLElement): void {
    this.origem = botao;
    this.indice = i;
    this.cdr.detectChanges();
    this.fechar?.nativeElement.focus();
  }

  fecharLightbox(): void {
    if (!this.aberto) {
      return;
    }
    this.indice = null;
    this.cdr.detectChanges();
    this.origem?.focus();
    this.origem = null;
  }

  navegar(passo: number): void {
    if (this.indice === null || !this.fotos.length) {
      return;
    }
    this.indice = (this.indice + passo + this.fotos.length) % this.fotos.length;
    this.cdr.markForCheck();
  }

  @HostListener('document:keydown', ['$event'])
  teclado(e: KeyboardEvent): void {
    if (!this.aberto) {
      return;
    }
    if (e.key === 'Escape') {
      this.fecharLightbox();
    } else if (e.key === 'ArrowRight') {
      this.navegar(1);
    } else if (e.key === 'ArrowLeft') {
      this.navegar(-1);
    } else if (e.key === 'Tab') {
      this.prenderFoco(e);
    }
  }

  /** Mantém o Tab dentro do diálogo. */
  private prenderFoco(e: KeyboardEvent): void {
    const caixa = this.fechar?.nativeElement.closest('[role="dialog"]');
    const itens = caixa ? (Array.from(caixa.querySelectorAll('button')) as HTMLElement[]) : [];
    if (!itens.length) {
      return;
    }
    const primeiro = itens[0];
    const ultimo = itens[itens.length - 1];
    if (e.shiftKey && document.activeElement === primeiro) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primeiro.focus();
    }
  }
}
