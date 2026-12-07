import { Directive, HostBinding, Input } from '@angular/core';

/** Estiliza input/textarea/select dentro de `app-campo` e liga erro e ajuda via ARIA. */
@Directive({ selector: 'input[appControleCampo], textarea[appControleCampo], select[appControleCampo]' })
export class ControleCampoDirective {
  @Input() invalido = false;
  /** ids (ajuda/erro) lidos pelo leitor de tela junto com o rótulo. */
  @Input() descritoPor: string | null = null;

  @HostBinding('class') readonly classe = 'campo__controle';
  @HostBinding('attr.aria-invalid') get ariaInvalid(): string | null {
    return this.invalido ? 'true' : null;
  }
  @HostBinding('attr.aria-describedby') get ariaDescribedby(): string | null {
    return this.descritoPor;
  }
}
