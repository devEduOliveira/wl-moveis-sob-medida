import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Inject, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';

import { imagemResponsiva } from '@core/utils/imagem.util';
import { ItemAmbiente, ROTA_PORTFOLIO } from '../inicio-pagina/inicio.conteudo';

/** Deslize horizontal mínimo (px) sobre a foto para trocar de ambiente. */
const DESLIZE_MINIMO = 40;

/** Tempo (ms) que cada ambiente fica em destaque na troca automática. */
export const TEMPO_AMBIENTE = 5000;

/**
 * Ambientes com uma foto grande que troca sozinha (crossfade). Um único indicador de fundo desliza até o item ativo
 * (as linhas da lista têm a mesma altura, então basta mover em múltiplos dela). Passar o mouse ou focar pausa; clicar
 * ou deslizar na foto escolhe o ambiente e encerra a troca automática. Com "reduzir movimento" não troca sozinho.
 */
@Component({
  selector: 'app-vitrine-ambientes',
  templateUrl: './vitrine-ambientes.component.html',
  styleUrls: ['./vitrine-ambientes.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VitrineAmbientesComponent implements OnInit, OnDestroy {
  @Input() ambientes: ItemAmbiente[] = [];

  readonly rota = ROTA_PORTFOLIO;
  readonly foto = imagemResponsiva;

  ativo = 0;
  /** O visitante está com o mouse ou o foco na lista. */
  apontando = false;
  /** O visitante escolheu um ambiente (clique ou deslize). */
  escolhido = false;
  automatico: boolean;

  private toque: { x: number; y: number } | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor(private readonly zona: NgZone, private readonly cdr: ChangeDetectorRef, @Inject(PLATFORM_ID) plataforma: object) {
    this.automatico = isPlatformBrowser(plataforma) && !(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  ngOnInit(): void {
    this.agendar();
  }

  ngOnDestroy(): void {
    this.parar();
  }

  apontar(indice: number): void {
    this.apontando = true;
    this.ativo = indice;
    this.parar();
  }

  soltar(): void {
    this.apontando = false;
    this.agendar();
  }

  aoPerderFoco(evento: FocusEvent, lista: HTMLElement): void {
    if (!lista.contains(evento.relatedTarget as Node | null)) {
      this.soltar();
    }
  }

  escolher(indice: number): void {
    this.escolhido = true;
    this.ativo = this.circular(indice);
    this.parar();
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
      this.escolher(this.ativo + (dx < 0 ? 1 : -1));
    }
  }

  private agendar(): void {
    this.parar();
    if (!this.automatico || this.escolhido || this.apontando || this.ambientes.length < 2) {
      return;
    }
    // Fora da zona do Angular: um timer sempre pendente impediria o prerender e os testes de estabilizarem.
    this.zona.runOutsideAngular(() => {
      this.timer = setTimeout(
        () =>
          this.zona.run(() => {
            this.ativo = this.circular(this.ativo + 1);
            this.cdr.markForCheck();
            this.agendar();
          }),
        TEMPO_AMBIENTE
      );
    });
  }

  private parar(): void {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  private circular(i: number): number {
    const n = this.ambientes.length;
    return n ? ((i % n) + n) % n : 0;
  }
}
