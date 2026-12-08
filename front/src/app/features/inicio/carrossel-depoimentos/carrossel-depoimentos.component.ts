import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Inject, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';

import { Depoimento } from '../inicio-pagina/inicio.conteudo';

export const TEMPO_DEPOIMENTO = 6000;

/**
 * Um depoimento por vez, grande e centralizado, com troca automática em fade e bolinhas de navegação.
 * Mouse ou foco em cima pausa; com "reduzir movimento" não troca sozinho.
 */
@Component({
  selector: 'app-carrossel-depoimentos',
  templateUrl: './carrossel-depoimentos.component.html',
  styleUrls: ['./carrossel-depoimentos.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarrosselDepoimentosComponent implements OnInit, OnDestroy {
  @Input() depoimentos: Depoimento[] = [];

  ativo = 0;
  automatico: boolean;
  private pausado = false;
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

  ir(indice: number): void {
    this.ativo = indice;
    this.agendar();
  }

  pausar(): void {
    this.pausado = true;
    this.parar();
  }

  retomar(): void {
    this.pausado = false;
    this.agendar();
  }

  aoPerderFoco(evento: FocusEvent, raiz: HTMLElement): void {
    if (!raiz.contains(evento.relatedTarget as Node | null)) {
      this.retomar();
    }
  }

  private agendar(): void {
    this.parar();
    if (!this.automatico || this.pausado || this.depoimentos.length < 2) {
      return;
    }
    // Fora da zona do Angular: um timer sempre pendente impediria o prerender e os testes de estabilizarem.
    this.zona.runOutsideAngular(() => {
      this.timer = setTimeout(
        () =>
          this.zona.run(() => {
            this.ativo = (this.ativo + 1) % this.depoimentos.length;
            this.cdr.markForCheck();
            this.agendar();
          }),
        TEMPO_DEPOIMENTO
      );
    });
  }

  private parar(): void {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
}
