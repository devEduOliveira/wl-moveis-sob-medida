import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { MapaSobDemandaComponent } from './mapa-sob-demanda.component';

class FakeIO {
  static ultimo: FakeIO;
  desconectou = false;
  constructor(public cb: (e: Array<{ isIntersecting: boolean }>) => void) {
    FakeIO.ultimo = this;
  }
  observe(): void {}
  disconnect(): void {
    this.desconectou = true;
  }
}

describe('MapaSobDemandaComponent', () => {
  let original: unknown;
  beforeEach(() => {
    original = (window as any).IntersectionObserver;
    (window as any).IntersectionObserver = FakeIO;
  });
  afterEach(() => {
    (window as any).IntersectionObserver = original;
  });

  function montar(endereco: string, plataforma = 'browser') {
    TestBed.configureTestingModule({
      declarations: [MapaSobDemandaComponent],
      providers: [{ provide: PLATFORM_ID, useValue: plataforma }],
    });
    const f = TestBed.createComponent(MapaSobDemandaComponent);
    f.componentInstance.endereco = endereco;
    f.detectChanges();
    return f;
  }

  it('cria o iframe só depois de visível e para de observar', () => {
    const f = montar('Rua A, 1');
    expect(f.nativeElement.querySelector('iframe')).toBeNull();
    FakeIO.ultimo.cb([{ isIntersecting: true }]);
    f.detectChanges();
    expect(f.nativeElement.querySelector('iframe').getAttribute('src')).toBe('https://www.google.com/maps?q=Rua%20A%2C%201&output=embed');
    expect(FakeIO.ultimo.desconectou).toBeTrue();
  });

  it('no servidor não observa nem cria iframe, mas mantém o link', () => {
    const f = montar('Rua A, 1', 'server');
    expect(f.nativeElement.querySelector('iframe')).toBeNull();
    expect(f.nativeElement.querySelector('a').getAttribute('href')).toContain('google.com/maps');
  });

  it('sem endereço não renderiza nada', () => {
    expect(montar('').nativeElement.textContent.trim()).toBe('');
  });
});
