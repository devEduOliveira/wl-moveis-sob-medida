import { AbstractControl, ValidationErrors } from '@angular/forms';

/** Validador de formulário: recusa texto só com espaços (o `Validators.required` aceita). */
export function textoObrigatorio(controle: AbstractControl): ValidationErrors | null {
  const valor = controle.value;
  return typeof valor === 'string' && valor.trim().length > 0 ? null : { textoObrigatorio: true };
}
