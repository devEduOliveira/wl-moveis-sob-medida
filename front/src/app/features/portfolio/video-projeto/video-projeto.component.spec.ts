import { CommonModule } from '@angular/common';
import { TestBed } from '@angular/core/testing';

import { VideoProjeto } from '../models/projeto.model';
import { VideoProjetoComponent } from './video-projeto.component';
import { autoplayPermitido } from './video-projeto.utils';

describe('VideoProjetoComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({ declarations: [VideoProjetoComponent], imports: [CommonModule] }));

  function criar(video: VideoProjeto): HTMLElement {
    const f = TestBed.createComponent(VideoProjetoComponent);
    f.componentInstance.video = video;
    f.detectChanges();
    return f.nativeElement as HTMLElement;
  }

  const poster = { src: 'assets/img/portfolio/closet-aberto/closet-amadeirado-led-01-960.webp', alt: 'Capa do vídeo' };

  it('no desktop, o vídeo de arquivo tem autoplay, muted, loop, playsinline, poster e a legenda', () => {
    spyOnProperty(window, 'innerWidth').and.returnValue(1280);
    const el = criar({ tipo: 'cloudinary', url: 'https://exemplo.invalid/video.mp4', poster });
    const v = el.querySelector('video') as HTMLVideoElement;
    ['autoplay', 'muted', 'loop', 'playsinline'].forEach((a) => expect(v.hasAttribute(a)).toBe(true));
    expect(v.getAttribute('poster')).toBe(poster.src);
    expect(v.getAttribute('data-src')).toBe('https://exemplo.invalid/video.mp4');
    expect(el.textContent).toContain('vídeo gerado a partir de fotos reais');
  });

  it('no celular, nada toca sozinho: poster de 480 px e o botão "Assistir ao vídeo" carrega o player', () => {
    spyOnProperty(window, 'innerWidth').and.returnValue(390);
    const f = TestBed.createComponent(VideoProjetoComponent);
    f.componentInstance.video = { tipo: 'youtube', id: 'abc', poster };
    f.detectChanges();
    f.detectChanges();
    const el = f.nativeElement as HTMLElement;
    expect(el.querySelector('iframe')).toBeNull();
    expect((el.querySelector('img') as HTMLImageElement).getAttribute('src')).toBe(poster.src.replace('-960.webp', '-480.webp'));
    const botao = el.querySelector('.video__assistir') as HTMLButtonElement;
    expect(botao.textContent).toContain('Assistir ao vídeo');
    botao.click();
    f.detectChanges();
    expect(el.querySelector('iframe')).not.toBeNull();
    expect(el.querySelector('.video__assistir')).toBeNull();
  });

  it('o do YouTube mostra o poster antes de o player carregar', () => {
    const el = criar({ tipo: 'youtube', id: 'abc', poster });
    expect((el.querySelector('img') as HTMLImageElement).getAttribute('alt')).toBe(poster.alt);
  });
});

describe('autoplayPermitido', () => {
  const desktop = { larguraTela: 1280, economiaDados: false, tipoConexao: '4g', reduzirMovimento: false };

  it('toca sozinho só no desktop com rede boa', () => {
    expect(autoplayPermitido(desktop)).toBe(true);
    expect(autoplayPermitido({ ...desktop, tipoConexao: null })).toBe(true);
  });

  it('não toca sozinho no celular, com economia de dados, em 2G/3G ou com menos movimento', () => {
    expect(autoplayPermitido({ ...desktop, larguraTela: 390 })).toBe(false);
    expect(autoplayPermitido({ ...desktop, economiaDados: true })).toBe(false);
    expect(autoplayPermitido({ ...desktop, tipoConexao: '3g' })).toBe(false);
    expect(autoplayPermitido({ ...desktop, reduzirMovimento: true })).toBe(false);
  });
});
