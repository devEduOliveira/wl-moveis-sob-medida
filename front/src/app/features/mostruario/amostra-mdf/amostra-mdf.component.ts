import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { EstiloAmostra } from '../mostruario.models';

/** Luminância relativa (0 a 1) de um hex #RRGGBB; decide se a amostra usa a textura clara ou a escura. */
export function luminanciaHex(hex: string): number {
  const m = /^#?([0-9a-f]{6})$/i.exec((hex || '').trim());
  if (!m) {
    return 1;
  }
  const canal = (i: number): number => {
    const c = parseInt(m[1].slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * canal(0) + 0.7152 * canal(2) + 0.0722 * canal(4);
}

/**
 * Amostra ilustrativa de um padrão de MDF, desenhada só com CSS (cor + textura genérica). Não é foto de catálogo:
 * serve até as fotos reais da marcenaria chegarem. A imagem é decorativa; o nome do padrão vem do texto ao lado.
 */
@Component({
  selector: 'app-amostra-mdf',
  templateUrl: './amostra-mdf.component.html',
  styleUrls: ['./amostra-mdf.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AmostraMdfComponent {
  @Input() cor = '#CCCCCC';
  @Input() estilo: EstiloAmostra = 'liso';

  get escuro(): boolean {
    return luminanciaHex(this.cor) < 0.18;
  }
}
