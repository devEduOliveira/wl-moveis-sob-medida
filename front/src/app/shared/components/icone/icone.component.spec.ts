import { TestBed } from '@angular/core/testing';

import { SharedModule } from '@shared/shared.module';
import { IconeComponent, NomeIcone } from './icone.component';

describe('IconeComponent', () => {
  const nomes: NomeIcone[] = [
    'whatsapp',
    'telefone',
    'email',
    'endereco',
    'instagram',
    'relogio',
    'seta-esquerda',
    'seta-direita',
    'fechar',
    'upload',
    'check',
    'lixeira',
  ];

  nomes.forEach((nome) =>
    it(`desenha o ícone "${nome}" como SVG decorativo`, () => {
      TestBed.configureTestingModule({ imports: [SharedModule] });
      const f = TestBed.createComponent(IconeComponent);
      f.componentInstance.nome = nome;
      f.detectChanges();
      const svg = f.nativeElement.querySelector('svg') as SVGElement;
      expect(svg.getAttribute('aria-hidden')).toBe('true');
      expect(svg.querySelectorAll('path, rect, circle').length).toBeGreaterThan(0);
    })
  );
});
