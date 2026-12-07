import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Inject, Input, NgZone, OnDestroy, PLATFORM_ID } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

/**
 * Mapa do Google (embed sem chave) criado só quando entra na área visível.
 * No servidor (prerender) ou sem IntersectionObserver não cria o iframe: fica só o link para o Google Maps.
 */
@Component({
  selector: 'app-mapa-sob-demanda',
  templateUrl: './mapa-sob-demanda.component.html',
  styleUrls: ['./mapa-sob-demanda.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MapaSobDemandaComponent implements AfterViewInit, OnDestroy {
  @Input() endereco = '';
  @Input() titulo = 'Mapa com a localização';

  embedUrl: SafeResourceUrl | null = null;
  private observador: IntersectionObserver | null = null;

  constructor(
    private readonly el: ElementRef<HTMLElement>,
    private readonly sanitizer: DomSanitizer,
    private readonly cdr: ChangeDetectorRef,
    private readonly zone: NgZone,
    @Inject(PLATFORM_ID) private readonly platformId: object
  ) {}

  get linkMapa(): string {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.endereco)}`;
  }

  ngAfterViewInit(): void {
    if (!this.endereco || !isPlatformBrowser(this.platformId) || typeof IntersectionObserver === 'undefined') {
      return;
    }
    this.observador = new IntersectionObserver((entradas) => {
      if (entradas.some((e) => e.isIntersecting)) {
        this.zone.run(() => this.carregar());
      }
    });
    this.observador.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.parar();
  }

  private carregar(): void {
    const url = `https://www.google.com/maps?q=${encodeURIComponent(this.endereco)}&output=embed`;
    this.embedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    this.parar();
    this.cdr.markForCheck();
  }

  private parar(): void {
    if (this.observador) {
      this.observador.disconnect();
      this.observador = null;
    }
  }
}
