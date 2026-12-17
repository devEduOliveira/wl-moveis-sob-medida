import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';

import { AntesDepoisComponent } from './components/antes-depois/antes-depois.component';

/**
 * O comparador antes/depois usa o web component <img-comparison-slider>, que o Angular não conhece: o CUSTOM_ELEMENTS_SCHEMA
 * fica só aqui, para o resto do SharedModule continuar acusando elemento desconhecido nos templates.
 */
@NgModule({
  declarations: [AntesDepoisComponent],
  imports: [CommonModule],
  exports: [AntesDepoisComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ComparadorModule {}
