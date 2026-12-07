import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Inject, Input, OnDestroy, PLATFORM_ID } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

import { VideoProjeto } from '../models/projeto.model';
import { LEGENDA_VIDEO } from '../portfolio.conteudo';

/**
 * Vídeo do projeto (YouTube ou Cloudinary) com autoplay, muted, loop e playsinline.
 * O player só é carregado quando o bloco se aproxima da viewport (IntersectionObserver);
 * até lá fica o poster. Sem IntersectionObserver (ou no servidor) carrega direto no browser.
 */
@Component({
  selector: 'app-video-projeto',
  templateUrl: './video-projeto.component.html',
  styleUrls: ['./video-projeto.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoProjetoComponent implements AfterViewInit, OnDestroy {
  @Input() video!: VideoProjeto;
  readonly legenda = LEGENDA_VIDEO;
  carregar = false;
  private observador?: IntersectionObserver;

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly sanitizer: DomSanitizer,
    private readonly cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private readonly plataforma: object
  ) {}

  get urlYoutube(): SafeResourceUrl | null {
    if (this.video.tipo !== 'youtube') {
      return null;
    }
    const id = encodeURIComponent(this.video.id);
    const url = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&playsinline=1&controls=1&rel=0`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  get urlCloudinary(): string | null {
    return this.video.tipo === 'cloudinary' ? this.video.url : null;
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.plataforma)) {
      return;
    }
    if (typeof IntersectionObserver === 'undefined') {
      this.ativar();
      return;
    }
    this.observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          this.ativar();
        }
      },
      { rootMargin: '200px' }
    );
    this.observador.observe(this.host.nativeElement);
  }

  ngOnDestroy(): void {
    this.observador?.disconnect();
  }

  private ativar(): void {
    this.observador?.disconnect();
    this.carregar = true;
    this.cdr.markForCheck();
    // o atributo `muted` não vira propriedade quando o elemento é criado pelo Angular: autoplay exige a propriedade
    const v = this.host.nativeElement.querySelector('video');
    if (v) {
      v.muted = true;
    }
  }
}
