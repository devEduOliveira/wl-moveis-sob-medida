import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, Inject, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';

/** Quanto a foto anda, de -folga a +folga, conforme a posição da moldura na tela (0 = moldura no meio da janela). */
export function deslocamentoParallax(topo: number, altura: number, janela: number, folga: number): number {
  const meio = (janela + altura) / 2;
  if (!meio || folga <= 0) {
    return 0;
  }
  const posicao = (topo + altura / 2 - janela / 2) / meio;
  return -Math.max(-1, Math.min(1, posicao)) * folga;
}

/**
 * Parallax suave numa foto de fundo: translateY a cada quadro, só enquanto a moldura (o elemento pai) está na tela.
 * A folga vem do CSS (quanto a foto é mais alta que a moldura), então o celular anda menos só por ter menos sobra.
 * Sem `background-attachment: fixed` (não funciona no iOS). Parado no servidor e com "reduzir movimento".
 */
@Directive({ selector: '[appParallax]' })
export class ParallaxDirective implements OnInit, OnDestroy {
  @Input('appParallax') ligado = false;

  private observador: IntersectionObserver | null = null;
  private quadro = 0;
  private escutando = false;

  constructor(private readonly el: ElementRef<HTMLElement>, private readonly zona: NgZone, @Inject(PLATFORM_ID) private readonly plataforma: object) {}

  ngOnInit(): void {
    if (!this.ligado || !isPlatformBrowser(this.plataforma) || typeof IntersectionObserver === 'undefined') {
      return;
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    // Fora da zona do Angular: rolar não precisa disparar detecção de mudanças.
    this.zona.runOutsideAngular(() => {
      this.observador = new IntersectionObserver((entradas) => this.escutar(entradas[entradas.length - 1].isIntersecting));
      this.observador.observe(this.el.nativeElement.parentElement as Element);
    });
  }

  ngOnDestroy(): void {
    this.observador?.disconnect();
    this.escutar(false);
  }

  private readonly agendar = (): void => {
    if (!this.quadro) {
      this.quadro = requestAnimationFrame(() => {
        this.quadro = 0;
        this.mover();
      });
    }
  };

  private escutar(ligar: boolean): void {
    if (ligar === this.escutando) {
      return;
    }
    this.escutando = ligar;
    if (ligar) {
      window.addEventListener('scroll', this.agendar, { passive: true });
      window.addEventListener('resize', this.agendar, { passive: true });
      this.agendar();
    } else if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.agendar);
      window.removeEventListener('resize', this.agendar);
      cancelAnimationFrame(this.quadro);
      this.quadro = 0;
    }
  }

  private mover(): void {
    const foto = this.el.nativeElement;
    const moldura = foto.parentElement as HTMLElement;
    const caixa = moldura.getBoundingClientRect();
    const folga = (foto.offsetHeight - caixa.height) / 2;
    const y = deslocamentoParallax(caixa.top, caixa.height, window.innerHeight, folga);
    foto.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
  }
}
