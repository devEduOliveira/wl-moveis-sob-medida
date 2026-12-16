import { CommonModule } from '@angular/common';
import { TestBed } from '@angular/core/testing';

import { VideoProjeto } from '../models/projeto.model';
import { VideoProjetoComponent } from './video-projeto.component';

describe('VideoProjetoComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({ declarations: [VideoProjetoComponent], imports: [CommonModule] }));

  function criar(video: VideoProjeto): HTMLElement {
    const f = TestBed.createComponent(VideoProjetoComponent);
    f.componentInstance.video = video;
    f.detectChanges();
    return f.nativeElement as HTMLElement;
  }

  const poster = { src: 'assets/img/portfolio/closet-aberto/closet-amadeirado-led-01-960.webp', alt: 'Capa do vídeo' };

  it('o vídeo de arquivo tem autoplay, muted, loop, playsinline, poster e a legenda', () => {
    const el = criar({ tipo: 'cloudinary', url: 'https://exemplo.invalid/video.mp4', poster });
    const v = el.querySelector('video') as HTMLVideoElement;
    ['autoplay', 'muted', 'loop', 'playsinline'].forEach((a) => expect(v.hasAttribute(a)).toBe(true));
    expect(v.getAttribute('poster')).toBe(poster.src);
    expect(v.getAttribute('data-src')).toBe('https://exemplo.invalid/video.mp4');
    expect(el.textContent).toContain('vídeo gerado a partir de fotos reais');
  });

  it('o do YouTube mostra o poster antes de o player carregar', () => {
    const el = criar({ tipo: 'youtube', id: 'abc', poster });
    expect((el.querySelector('img') as HTMLImageElement).getAttribute('alt')).toBe(poster.alt);
  });
});
