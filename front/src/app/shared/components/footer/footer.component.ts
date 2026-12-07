import { Component, Input } from '@angular/core';

import { linkTel, linkWhatsapp, usuarioInstagram } from '@core/utils/contato.util';

/**
 * Rodapé em --cor-marca, em 3 colunas no desktop e empilhado no celular:
 * (1) logo e frase curta, (2) contato com ícones (WhatsApp, telefone, e-mail, endereço), (3) Instagram e horário.
 * Embaixo, uma linha com o copyright. Cada item só aparece quando o dado vem preenchido.
 */
@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  @Input() marca = '';
  @Input() frase = '';
  @Input() telefone = '';
  @Input() whatsapp = '';
  @Input() email = '';
  @Input() endereco = '';
  @Input() instagram = '';
  @Input() horario = '';
  @Input() copyright = '';

  get telefoneHref(): string {
    return linkTel(this.telefone);
  }

  get whatsappHref(): string {
    return linkWhatsapp(this.whatsapp);
  }

  get usuarioInstagram(): string {
    return usuarioInstagram(this.instagram);
  }

  get temContato(): boolean {
    return !!(this.telefone || this.whatsapp || this.email || this.endereco);
  }

  get temSocial(): boolean {
    return !!(this.instagram || this.horario);
  }
}
