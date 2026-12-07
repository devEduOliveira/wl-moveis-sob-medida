import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Directive, ElementRef, Inject, OnDestroy, PLATFORM_ID, Renderer2 } from '@angular/core';

/**
 * Surgir de baixo ao entrar na tela (uma vez). Não esconde nada no prerender, sem IntersectionObserver, com
 * prefers-reduced-motion, nem o que já está visível ao abrir a página (evita piscar).
 */
@Directive({ selector: '[appRevelar]' })
export class RevelarDirective implements AfterViewInit, OnDestroy {
  private observador: IntersectionObserver | null = null;

  constructor(private readonly el: ElementRef<HTMLElement>, private readonly renderer: Renderer2, @Inject(PLATFORM_ID) private readonly plataforma: object) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.plataforma) || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const reduzir = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alvo = this.el.nativeElement;
    if (reduzir || alvo.getBoundingClientRect().top < window.innerHeight) {
      return;
    }
    this.renderer.addClass(alvo, 'revelar');
    this.observador = new IntersectionObserver((entradas) => {
      if (entradas.some((e) => e.isIntersecting)) {
        this.renderer.addClass(alvo, 'revelar--visivel');
        this.parar();
      }
    });
    this.observador.observe(alvo);
  }

  ngOnDestroy(): void {
    this.parar();
  }

  private parar(): void {
    if (this.observador) {
      this.observador.disconnect();
      this.observador = null;
    }
  }
}
