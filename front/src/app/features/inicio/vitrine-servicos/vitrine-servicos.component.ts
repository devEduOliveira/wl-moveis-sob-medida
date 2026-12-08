import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, Inject, Input, PLATFORM_ID } from '@angular/core';

import { srcsetImagem } from '@core/utils/imagem.util';
import { ItemServico, ROTA_PORTFOLIO } from '../inicio-pagina/inicio.conteudo';

/** Deslize horizontal mínimo (px) sobre a foto para trocar de ambiente. */
const DESLIZE_MINIMO = 40;

/**
 * Ambientes com uma foto grande que troca sozinha (crossfade). O tempo é a própria barra de progresso do item ativo:
 * quando a animação CSS dela termina, passa ao próximo. Passar o mouse ou focar pausa; clicar ou deslizar na foto
 * escolhe o ambiente e encerra a troca automática. Com "reduzir movimento" não há barra nem troca.
 */
@Component({
  selector: 'app-vitrine-servicos',
  templateUrl: './vitrine-servicos.component.html',
  styleUrls: ['./vitrine-servicos.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VitrineServicosComponent {
  @Input() servicos: ItemServico[] = [];

  readonly rota = ROTA_PORTFOLIO;
  readonly srcset = srcsetImagem;

  ativo = 0;
  /** O visitante está com o mouse ou o foco na lista. */
  apontando = false;
  /** O visitante escolheu um ambiente (clique ou deslize). */
  escolhido = false;
  automatico: boolean;

  private toque: { x: number; y: number } | null = null;

  constructor(@Inject(PLATFORM_ID) plataforma: object) {
    this.automatico = isPlatformBrowser(plataforma) && !(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /** A barra corre só enquanto há troca automática pela frente. */
  get correndo(): boolean {
    return this.automatico && !this.escolhido;
  }

  apontar(indice: number): void {
    this.apontando = true;
    this.ativo = indice;
  }

  soltar(): void {
    this.apontando = false;
  }

  aoPerderFoco(evento: FocusEvent, lista: HTMLElement): void {
    if (!lista.contains(evento.relatedTarget as Node | null)) {
      this.soltar();
    }
  }

  escolher(indice: number): void {
    this.escolhido = true;
    this.ativo = this.circular(indice);
  }

  avancar(): void {
    if (this.correndo && !this.apontando) {
      this.ativo = this.circular(this.ativo + 1);
    }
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

  private circular(i: number): number {
    const n = this.servicos.length;
    return n ? ((i % n) + n) % n : 0;
  }
}
