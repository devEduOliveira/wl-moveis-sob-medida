import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Input, NgZone, OnDestroy, ViewChild } from '@angular/core';

import { contador } from '@core/utils/contador.util';

/** O que o carrossel precisa de cada projeto (o `Projeto` do portfólio atende). */
export interface ParAntesDepois {
  /** Sem slug o par é só um exemplo: não leva a página de projeto. */
  slug?: string;
  titulo: string;
  ambiente?: string;
  /** Largura / altura das fotos do par: o slide usa essa proporção, sem cortar. */
  razao?: number;
  antes?: { src: string; alt: string };
  depois?: { src: string; alt: string };
}

/**
 * Carrossel de pares antes/depois (home e portfólio): um por tela, na largura toda, com o nome e o ambiente sobre a foto.
 * Setas, contador e deslize no celular (scroll-snap nativo). Cada par aparece na própria proporção (`razao`), centralizado e com altura máxima.
 * O divisor só é arrastado pela alça, para o resto da foto continuar livre para deslizar de um par para o outro.
 * A rolagem é ouvida fora da zona do Angular (ouvinte passivo): a detecção de mudanças só roda quando o par muda.
 */
@Component({
  selector: 'app-carrossel-antes-depois',
  templateUrl: './carrossel-antes-depois.component.html',
  styleUrls: ['./carrossel-antes-depois.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarrosselAntesDepoisComponent implements AfterViewInit, OnDestroy {
  /** Só projetos com `antes` e `depois`. */
  @Input() projetos: ParAntesDepois[] = [];
  /** Ressalva curta ao lado do contador (ex.: fotos ilustrativas). */
  @Input() aviso = '';

  indice = 0;

  @ViewChild('trilho') private trilho?: ElementRef<HTMLElement>;

  private removerOuvinte?: () => void;

  constructor(private readonly cdr: ChangeDetectorRef, private readonly zona: NgZone) {}

  ngAfterViewInit(): void {
    const trilho = this.trilho?.nativeElement;
    if (!trilho) {
      return;
    }
    const fn = () => this.aoRolar();
    this.zona.runOutsideAngular(() => trilho.addEventListener('scroll', fn, { passive: true }));
    this.removerOuvinte = () => trilho.removeEventListener('scroll', fn);
  }

  ngOnDestroy(): void {
    this.removerOuvinte?.();
  }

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
      this.cdr.detectChanges();
    }
  }

  private limitar(i: number): number {
    return Math.max(0, Math.min(i, this.projetos.length - 1));
  }
}
