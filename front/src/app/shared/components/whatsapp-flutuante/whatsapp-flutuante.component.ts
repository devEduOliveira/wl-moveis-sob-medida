import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Inject, Input, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';

import { ConfigService } from '@core/services/config.service';
import { linkWhatsapp } from '@core/utils/contato.util';

/** Campos em que se digita: com o teclado do celular aberto, o botão fixo cobriria justamente o que está sendo preenchido. */
const CAMPO_DE_DIGITAR = 'input:not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="button"]):not([type="submit"]), select, textarea';

/**
 * Botão fixo de WhatsApp. O número vem do config (sem número, não aparece). Some quando `oculto` (menu do celular aberto) e
 * enquanto um campo de texto tem o foco (o teclado do celular deixa pouco espaço e o botão cobriria o campo).
 */
@Component({
  selector: 'app-whatsapp-flutuante',
  templateUrl: './whatsapp-flutuante.component.html',
  styleUrls: ['./whatsapp-flutuante.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsappFlutuanteComponent implements OnInit, OnDestroy {
  readonly href: string;

  @Input() oculto = false;

  /** Há um campo de texto com foco. */
  digitando = false;

  private readonly removedores: Array<() => void> = [];

  constructor(
    config: ConfigService,
    private readonly cdr: ChangeDetectorRef,
    private readonly zona: NgZone,
    @Inject(DOCUMENT) private readonly documento: Document,
    @Inject(PLATFORM_ID) private readonly plataforma: object
  ) {
    this.href = linkWhatsapp(config.site.whatsapp);
  }

  ngOnInit(): void {
    if (!isPlatformBrowser(this.plataforma)) {
      return;
    }
    const atualizar = () => {
      const ativo = this.documento.activeElement;
      const digitando = !!ativo && ativo.matches(CAMPO_DE_DIGITAR);
      if (digitando !== this.digitando) {
        this.digitando = digitando;
        this.cdr.detectChanges();
      }
    };
    // no focusout o foco ainda não chegou ao próximo elemento: confere no ciclo seguinte
    const aoSair = () => setTimeout(atualizar);
    this.zona.runOutsideAngular(() => {
      this.documento.addEventListener('focusin', atualizar);
      this.documento.addEventListener('focusout', aoSair);
    });
    this.removedores.push(
      () => this.documento.removeEventListener('focusin', atualizar),
      () => this.documento.removeEventListener('focusout', aoSair)
    );
  }

  ngOnDestroy(): void {
    this.removedores.forEach((remover) => remover());
  }
}
