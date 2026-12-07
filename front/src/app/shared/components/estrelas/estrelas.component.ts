import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export const NOTA_MAXIMA = 5;

/** Nota em estrelas. O conjunto é uma imagem para leitor de tela ("Nota 4 de 5"); as estrelas em si são decorativas. */
@Component({
  selector: 'app-estrelas',
  templateUrl: './estrelas.component.html',
  styleUrls: ['./estrelas.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EstrelasComponent {
  readonly posicoes = [1, 2, 3, 4, 5];

  /** Nota de 1 a 5. Ausente ou inválida: nada é exibido. Fora da faixa ou fracionária: arredonda e limita a 1..5. */
  @Input() nota: number | null | undefined = 0;

  get valor(): number {
    const n = typeof this.nota === 'number' && isFinite(this.nota) ? Math.round(this.nota) : 0;
    return n < 1 ? 0 : Math.min(n, NOTA_MAXIMA);
  }

  get rotulo(): string {
    return 'Nota ' + this.valor + ' de ' + NOTA_MAXIMA;
  }
}
