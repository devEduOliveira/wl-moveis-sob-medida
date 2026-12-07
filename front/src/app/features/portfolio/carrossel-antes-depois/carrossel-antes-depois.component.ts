import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Input, ViewChild } from '@angular/core';

import { contador } from '@core/utils/contador.util';
import { Projeto } from '../models/projeto.model';

/**
 * Carrossel de pares antes/depois: um por tela, com setas, contador e deslize no celular (scroll-snap nativo).
 * O divisor só é arrastado pela alça, para o resto da foto continuar livre para deslizar de um par para o outro.
 */
@Component({
  selector: 'app-carrossel-antes-depois',
  templateUrl: './carrossel-antes-depois.component.html',
  styleUrls: ['./carrossel-antes-depois.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarrosselAntesDepoisComponent {
  /** Só projetos com `antes` e `depois`. */
  @Input() projetos: Projeto[] = [];

  indice = 0;

  @ViewChild('trilho') private trilho?: ElementRef<HTMLElement>;

  constructor(private readonly cdr: ChangeDetectorRef) {}

  get contador(): string {
    return contador(this.indice, this.projetos.length);
  }

  ir(destino: number): void {
    this.indice = this.limitar(destino);
    const trilho = this.trilho?.nativeElement;
    if (trilho) {
      const reduzir = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      trilho.scrollTo({ left: this.indice * trilho.clientWidth, behavior: reduzir ? 'auto' : 'smooth' });
    }
  }

  aoRolar(): void {
    const trilho = this.trilho?.nativeElement;
    if (!trilho || !trilho.clientWidth) {
      return;
    }
    const atual = this.limitar(Math.round(trilho.scrollLeft / trilho.clientWidth));
    if (atual !== this.indice) {
      this.indice = atual;
      this.cdr.markForCheck();
    }
  }

  private limitar(i: number): number {
    return Math.max(0, Math.min(i, this.projetos.length - 1));
  }
}
