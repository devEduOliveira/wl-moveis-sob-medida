import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, Inject, Input, OnInit, PLATFORM_ID } from '@angular/core';

import { srcsetImagem } from '@core/utils/imagem.util';

const PASSO_TECLADO = 5;

/**
 * Comparação "antes e depois": duas fotos sobrepostas com um divisor arrastável (mouse, toque e setas do teclado).
 * Usa o web component da lib img-comparison-slider, registrado só no browser (no prerender/SSR não existe `customElements`).
 */
@Component({
  selector: 'app-antes-depois',
  templateUrl: './antes-depois.component.html',
  styleUrls: ['./antes-depois.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AntesDepoisComponent implements OnInit {
  @Input() imagemAntes = '';
  @Input() altAntes = '';
  @Input() imagemDepois = '';
  @Input() altDepois = '';
  /** Largura que a comparação ocupa na tela, para o navegador escolher o arquivo certo. */
  @Input() sizes = '(min-width: 1024px) 896px, 100vw';
  /** Posição inicial do divisor, de 0 a 100. */
  @Input() posicaoInicial = 50;
  /** Arrastar só pela alça: o resto da foto fica livre para deslizar (usado dentro de um carrossel). */
  @Input() somenteAlca = false;
  /** Nome acessível do divisor (leitor de tela). */
  @Input() rotulo = 'Divisor da comparação entre antes e depois. Use as setas esquerda e direita para mover.';

  get srcsetAntes(): string {
    return srcsetImagem(this.imagemAntes);
  }

  get srcsetDepois(): string {
    return srcsetImagem(this.imagemDepois);
  }

  /** Posição atual do divisor, exposta ao leitor de tela (`aria-valuenow`). */
  valor = 50;

  constructor(@Inject(PLATFORM_ID) private readonly plataforma: object) {}

  ngOnInit(): void {
    this.valor = this.posicaoInicial;
    if (isPlatformBrowser(this.plataforma)) {
      import('img-comparison-slider').catch(() => undefined);
    }
  }

  /**
   * Teclado: a animação por tecla da lib é desligada (`keyboard="disabled"`) e cada seta move o divisor em passos fixos,
   * de forma previsível (a tecla repetida do sistema continua movendo). Home e End vão às pontas.
   */
  aoMover(elemento: HTMLElement): void {
    this.valor = Number((elemento as HTMLElement & { value: number }).value);
  }

  aoTeclar(evento: KeyboardEvent, elemento: HTMLElement): void {
    const slider = elemento as HTMLElement & { value: number };
    const atual = Number(slider.value);
    let novo: number;
    if (evento.key === 'ArrowRight') {
      novo = atual + PASSO_TECLADO;
    } else if (evento.key === 'ArrowLeft') {
      novo = atual - PASSO_TECLADO;
    } else if (evento.key === 'Home') {
      novo = 0;
    } else if (evento.key === 'End') {
      novo = 100;
    } else {
      return;
    }
    evento.preventDefault();
    slider.value = Math.min(100, Math.max(0, novo));
    this.valor = slider.value;
  }
}
