import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input } from '@angular/core';

export interface ItemAccordion {
  titulo: string;
  texto: string;
}

let proximoId = 0;

/** Accordion acessível: cabeçalho em button (aria-expanded/aria-controls) e painel com `hidden`. Vários painéis podem ficar abertos; todos começam fechados. */
@Component({
  selector: 'app-accordion',
  templateUrl: './accordion.component.html',
  styleUrls: ['./accordion.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccordionComponent {
  @Input() itens: ItemAccordion[] = [];
  /** Nível do título de cada item: 2 quando o acordeão vem logo abaixo do H1 da página (sem H2 no meio). */
  @Input() nivel: 2 | 3 = 3;

  constructor(private readonly cdr: ChangeDetectorRef) {}

  readonly prefixo = 'accordion-' + proximoId++;
  private readonly abertos = new Set<number>();

  aberto(i: number): boolean {
    return this.abertos.has(i);
  }

  alternar(i: number): void {
    if (this.abertos.has(i)) {
      this.abertos.delete(i);
    } else {
      this.abertos.add(i);
    }
    // atualiza o DOM na hora (o painel e o aria-expanded mudam no mesmo clique, mesmo fora de zona)
    this.cdr.detectChanges();
  }
}
