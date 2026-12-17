import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  ElementRef,
  Inject,
  Input,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  QueryList,
  TemplateRef,
  ViewChild,
  ViewChildren,
} from '@angular/core';

import { contador } from '@core/utils/contador.util';

/** Contexto que cada item recebe no modelo: `let-item let-foco="foco" let-indice="indice"`. */
export interface ContextoItemCarrossel<T> {
  $implicit: T;
  foco: boolean;
  indice: number;
}

/** Deslize mínimo (px) no palco para passar ao item vizinho. */
const DESLIZE_MINIMO = 40;

/**
 * Carrossel com foco: o item em foco aparece grande no palco, com a sua ficha ao lado; no trilho abaixo, os outros ficam menores e apagados.
 * - Mouse: passar o mouse sobre uma miniatura põe o item em foco; clicar centraliza.
 * - Toque: deslizar o trilho (o item que para no centro ganha o foco) ou o próprio palco. Rolagem e toque são ouvidos fora da zona do
 *   Angular e como passivos: o deslize não espera a detecção de mudanças, que só roda quando o item em foco muda.
 * - Teclado: setas esquerda/direita, Home e End movem o foco (um item por vez, com tabulação só no item em foco); as setas da tela fazem o mesmo.
 * A miniatura vem do primeiro `<ng-template let-item>` projetado (recebe `foco` e `indice`) e o palco, do `<ng-template #palco let-item>`.
 */
@Component({
  selector: 'app-carrossel-foco',
  templateUrl: './carrossel-foco.component.html',
  styleUrls: ['./carrossel-foco.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarrosselFocoComponent<T = unknown> implements AfterViewInit, OnDestroy {
  @Input() itens: T[] = [];
  /** Nome do carrossel para leitores de tela (ex.: "Padrões unicolores"). */
  @Input() rotulo = '';
  /** Item que começa em foco (limitado ao tamanho da lista). */
  @Input() inicial = 0;

  @ContentChild(TemplateRef) modelo!: TemplateRef<ContextoItemCarrossel<T>>;
  @ContentChild('palco') palco?: TemplateRef<ContextoItemCarrossel<T>>;
  @ViewChild('trilho') private trilho?: ElementRef<HTMLElement>;
  @ViewChildren('elemento') private elementos?: QueryList<ElementRef<HTMLElement>>;

  foco = 0;
  private quadro = 0;
  private ultimoX = -1;
  private ultimoY = -1;
  private inicioToque: number | null = null;

  private readonly removedores: Array<() => void> = [];

  constructor(
    private readonly cdr: ChangeDetectorRef,
    private readonly zona: NgZone,
    private readonly host: ElementRef<HTMLElement>,
    @Inject(PLATFORM_ID) private readonly plataforma: object
  ) {}

  ngAfterViewInit(): void {
    this.foco = this.limitar(this.inicial);
    this.cdr.detectChanges();
    if (isPlatformBrowser(this.plataforma)) {
      // espera o layout (e as fontes) assentarem antes de centralizar o primeiro item
      setTimeout(() => this.centralizar(this.foco, false));
      this.zona.runOutsideAngular(() => this.ouvirGestos());
    }
  }

  /** Rolagem do trilho e deslize no palco: ouvintes passivos, fora da zona do Angular. */
  private ouvirGestos(): void {
    const ouvir = (alvo: EventTarget, tipo: string, fn: (e: Event) => void) => {
      alvo.addEventListener(tipo, fn, { passive: true });
      this.removedores.push(() => alvo.removeEventListener(tipo, fn));
    };
    const noPalco = (e: Event) => !!(e.target as Element | null)?.closest?.('.palco');
    if (this.trilho) {
      ouvir(this.trilho.nativeElement, 'scroll', () => this.aoRolar());
    }
    ouvir(this.host.nativeElement, 'touchstart', (e) => noPalco(e) && this.aoTocar(e as TouchEvent));
    ouvir(this.host.nativeElement, 'touchend', (e) => noPalco(e) && this.zona.run(() => this.aoSoltar(e as TouchEvent)));
  }

  ngOnDestroy(): void {
    this.removedores.forEach((remover) => remover());
    if (this.quadro && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(this.quadro);
    }
  }

  get total(): number {
    return this.itens.length;
  }

  get contador(): string {
    return contador(this.foco, this.total);
  }

  /** Quanto da lista já foi percorrido, de 0 a 100. */
  get progresso(): number {
    return this.total ? ((this.foco + 1) / this.total) * 100 : 0;
  }

  aoTocar(e: TouchEvent): void {
    this.inicioToque = e.changedTouches[0].clientX;
  }

  aoSoltar(e: TouchEvent): void {
    if (this.inicioToque === null) {
      return;
    }
    const delta = e.changedTouches[0].clientX - this.inicioToque;
    this.inicioToque = null;
    if (Math.abs(delta) >= DESLIZE_MINIMO) {
      this.mover(delta < 0 ? 1 : -1);
    }
  }

  contexto(item: T, indice: number): ContextoItemCarrossel<T> {
    return { $implicit: item, foco: indice === this.foco, indice };
  }

  /**
   * Movimento REAL do mouse sobre o item põe o item em foco. Quando a lista rola sob um ponteiro parado, o navegador gera
   * eventos de mouse "falsos" com as mesmas coordenadas: ignorá-los evita que o item sob o ponteiro roube o foco do item clicado ou centralizado.
   */
  aoMoverMouse(e: MouseEvent, indice: number): void {
    if (e.clientX === this.ultimoX && e.clientY === this.ultimoY) {
      return;
    }
    this.ultimoX = e.clientX;
    this.ultimoY = e.clientY;
    this.focar(indice);
  }

  /** Foco de teclado ou do mouse sobre o item: ele cresce, sem rolar a lista. */
  focar(indice: number): void {
    if (indice !== this.foco) {
      this.foco = indice;
      this.cdr.markForCheck();
    }
  }

  /** Clique no item (ou nas setas): foca e centraliza. */
  selecionar(indice: number): void {
    this.foco = this.limitar(indice);
    this.centralizar(this.foco, true);
    this.cdr.markForCheck();
  }

  mover(passo: number): void {
    this.selecionar(this.foco + passo);
  }

  aoTeclar(e: KeyboardEvent): void {
    const destino: { [tecla: string]: number } = {
      ArrowRight: this.foco + 1,
      ArrowLeft: this.foco - 1,
      Home: 0,
      End: this.total - 1,
    };
    if (!(e.key in destino)) {
      return;
    }
    e.preventDefault();
    this.selecionar(destino[e.key]);
    this.cdr.detectChanges();
    this.elementoDe(this.foco)?.focus({ preventScroll: true });
  }

  /** Durante a rolagem (toque ou setas), o item mais próximo do centro assume o foco. */
  aoRolar(): void {
    if (typeof requestAnimationFrame === 'undefined' || this.quadro) {
      return;
    }
    this.quadro = requestAnimationFrame(() => {
      this.quadro = 0;
      const mais = this.maisPertoDoCentro();
      if (mais >= 0 && mais !== this.foco) {
        this.foco = mais;
        // fora da zona do Angular: atualiza só este componente
        this.cdr.detectChanges();
      }
    });
  }

  private maisPertoDoCentro(): number {
    const trilho = this.trilho?.nativeElement;
    if (!trilho || !this.elementos) {
      return -1;
    }
    const centro = trilho.scrollLeft + trilho.clientWidth / 2;
    let melhor = -1;
    let menor = Infinity;
    this.elementos.forEach((el, i) => {
      const e = el.nativeElement;
      const d = Math.abs(e.offsetLeft + e.offsetWidth / 2 - centro);
      if (d < menor) {
        menor = d;
        melhor = i;
      }
    });
    return melhor;
  }

  private centralizar(indice: number, suave: boolean): void {
    const trilho = this.trilho?.nativeElement;
    const el = this.elementoDe(indice);
    if (!trilho || !el) {
      return;
    }
    const left = el.offsetLeft + el.offsetWidth / 2 - trilho.clientWidth / 2;
    const reduzir = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    trilho.scrollTo({ left, behavior: suave && !reduzir ? 'smooth' : 'auto' });
  }

  private elementoDe(indice: number): HTMLElement | null {
    const lista = this.elementos ? this.elementos.toArray() : [];
    return lista[indice] ? lista[indice].nativeElement : null;
  }

  private limitar(i: number): number {
    return Math.max(0, Math.min(i, this.total - 1));
  }
}
