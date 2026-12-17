import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Inject, Input, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

import { VideoProjeto } from '../models/projeto.model';
import { LEGENDA_VIDEO } from '../portfolio.conteudo';
import { autoplayPermitido, contextoDoNavegador } from './video-projeto.utils';

/**
 * Vídeo do projeto (YouTube ou Cloudinary), muted, loop e playsinline.
 * No desktop com rede boa, o player carrega sozinho (com autoplay) quando o bloco se aproxima da viewport; até lá fica o poster.
 * No celular, com economia de dados, rede 2G/3G ou preferência por menos movimento, nada é baixado até a pessoa tocar em
 * "Assistir ao vídeo" (o poster usa a versão de 480 px).
 */
@Component({
  selector: 'app-video-projeto',
  templateUrl: './video-projeto.component.html',
  styleUrls: ['./video-projeto.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoProjetoComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() video!: VideoProjeto;
  readonly legenda = LEGENDA_VIDEO;
  carregar = false;
  /** Toca sozinho (desktop com rede boa) ou espera o clique em "Assistir ao vídeo". */
  automatico = true;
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

  /** Poster leve (480 px) quando o vídeo não toca sozinho; a versão de 960 px no desktop. */
  get poster(): string {
    return this.automatico ? this.video.poster.src : this.video.poster.src.replace(/-960\.webp$/, '-480.webp');
  }

  /** Clique em "Assistir ao vídeo": carrega o player e começa a tocar. */
  assistir(): void {
    this.ativar();
    const v = this.host.nativeElement.querySelector('video');
    if (v) {
      v.play().catch(() => undefined);
    }
  }

  /** Decide antes da primeira renderização, para o template já nascer com o poster e o botão certos. */
  ngOnInit(): void {
    if (isPlatformBrowser(this.plataforma)) {
      this.automatico = autoplayPermitido(contextoDoNavegador());
    }
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.plataforma) || !this.automatico) {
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
