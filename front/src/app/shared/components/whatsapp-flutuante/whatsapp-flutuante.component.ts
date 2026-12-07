import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { ConfigService } from '@core/services/config.service';
import { linkWhatsapp } from '@core/utils/contato.util';

/** Botão redondo e fixo de WhatsApp. O número vem do config (sem número, não aparece); some quando `oculto` (menu do celular aberto). */
@Component({
  selector: 'app-whatsapp-flutuante',
  templateUrl: './whatsapp-flutuante.component.html',
  styleUrls: ['./whatsapp-flutuante.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsappFlutuanteComponent {
  readonly href: string;

  @Input() oculto = false;

  constructor(config: ConfigService) {
    this.href = linkWhatsapp(config.site.whatsapp);
  }
}
