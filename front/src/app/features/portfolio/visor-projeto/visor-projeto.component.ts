import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, HostListener, Inject, Input, OnChanges, ViewChild } from '@angular/core';

import { imagemResponsiva } from '@core/utils/imagem.util';
import { Imagem } from '../models/projeto.model';

/** Deslize horizontal mínimo (px) sobre a foto para trocar. */
const DESLIZE_MINIMO = 40;

/**
 * Abertura da página do projeto: a foto grande de ponta a ponta, com o nome e o ambiente sobre a faixa desfocada, e o
 * carrossel de miniaturas logo abaixo. Troca por miniatura, setas, teclado (← →) ou deslize.
 */
@Component({
  selector: 'app-visor-projeto',
  templateUrl: './visor-projeto.component.html',
  styleUrls: ['./visor-projeto.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VisorProjetoComponent implements OnChanges {
  @Input() fotos: Imagem[] = [];
  @Input() titulo = '';
  @Input() ambiente = '';

  readonly foto = imagemResponsiva;
  atual = 0;

  @ViewChild('trilho') private trilho?: ElementRef<HTMLElement>;
  private toque: { x: number; y: number } | null = null;

  constructor(private readonly el: ElementRef<HTMLElement>, private readonly cdr: ChangeDetectorRef, @Inject(DOCUMENT) private readonly documento: Document) {}

  ngOnChanges(): void {
    this.atual = 0;
  }

  ir(indice: number): void {
    const n = this.fotos.length;
    if (!n) {
      return;
    }
    this.atual = ((indice % n) + n) % n;
    this.cdr.markForCheck();
    this.mostrarMiniatura();
  }

  /** As setas do teclado valem na página sem foco ou com o foco no visor (o antes e depois tem as setas dele). */
  @HostListener('document:keydown', ['$event'])
  teclado(e: KeyboardEvent): void {
    const alvo = e.target as Node;
    const noVisor = this.el.nativeElement.contains(alvo) || alvo === this.documento.body || alvo === this.documento;
    if (!noVisor || e.altKey || e.ctrlKey || e.metaKey || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) {
      return;
    }
    e.preventDefault();
    this.ir(this.atual + (e.key === 'ArrowRight' ? 1 : -1));
  }

  aoTocar(e: TouchEvent): void {
    const t = e.changedTouches[0];
    this.toque = { x: t.clientX, y: t.clientY };
  }

  aoSoltarToque(e: TouchEvent): void {
    if (!this.toque) {
      return;
    }
    const t = e.changedTouches[0];
    const dx = t.clientX - this.toque.x;
    const dy = t.clientY - this.toque.y;
    this.toque = null;
    // Deslize vertical é rolagem da página, não troca de foto.
    if (Math.abs(dx) >= DESLIZE_MINIMO && Math.abs(dx) > Math.abs(dy)) {
      this.ir(this.atual + (dx < 0 ? 1 : -1));
    }
  }

  /** Rola só o trilho (nunca a página) para a miniatura ativa ficar à vista. */
  private mostrarMiniatura(): void {
    const trilho = this.trilho?.nativeElement;
    const item = trilho?.children[this.atual] as HTMLElement | undefined;
    if (trilho && item) {
      trilho.scrollLeft = item.offsetLeft - (trilho.clientWidth - item.offsetWidth) / 2;
    }
  }
}
