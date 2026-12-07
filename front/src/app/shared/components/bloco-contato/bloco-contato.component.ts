import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

import { linkTel, linkWhatsapp, usuarioInstagram } from '@core/utils/contato.util';
import { NomeIcone } from '../icone/icone.component';

export interface CartaoContato {
  icone: NomeIcone;
  rotulo: string;
  valor: string;
  /** Sem link, o cartão é só informativo (horário). */
  href: string;
  externo: boolean;
  ariaLabel: string;
}

/**
 * Contato em 2 colunas: à esquerda o texto projetado e a lista com ícones (WhatsApp, telefone, e-mail, endereço, horário e, se vier, Instagram);
 * à direita o mapa, que só carrega quando aparece na tela. Usado na seção "Fale com a gente" da home. Cada item só existe com o dado preenchido.
 */
@Component({
  selector: 'app-bloco-contato',
  templateUrl: './bloco-contato.component.html',
  styleUrls: ['./bloco-contato.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlocoContatoComponent {
  @Input() telefone = '';
  @Input() whatsapp = '';
  @Input() email = '';
  @Input() endereco = '';
  @Input() instagram = '';
  @Input() horario = '';

  get cartoes(): CartaoContato[] {
    const lista: CartaoContato[] = [];
    const whats = linkWhatsapp(this.whatsapp);
    const tel = linkTel(this.telefone);
    if (whats) {
      lista.push({
        icone: 'whatsapp',
        rotulo: 'WhatsApp',
        valor: 'Conversar agora',
        href: whats,
        externo: true,
        ariaLabel: 'Conversar no WhatsApp (abre em nova aba)',
      });
    }
    if (tel) {
      lista.push({ icone: 'telefone', rotulo: 'Telefone', valor: this.telefone, href: tel, externo: false, ariaLabel: 'Ligar para ' + this.telefone });
    }
    if (this.email) {
      lista.push({
        icone: 'email',
        rotulo: 'E-mail',
        valor: this.email,
        href: 'mailto:' + this.email,
        externo: false,
        ariaLabel: 'Enviar e-mail para ' + this.email,
      });
    }
    if (this.endereco) {
      const mapa = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(this.endereco);
      lista.push({
        icone: 'endereco',
        rotulo: 'Endereço',
        valor: this.endereco,
        href: mapa,
        externo: true,
        ariaLabel: 'Abrir o endereço no Google Maps (abre em nova aba)',
      });
    }
    if (this.horario) {
      lista.push({ icone: 'relogio', rotulo: 'Horário de atendimento', valor: this.horario, href: '', externo: false, ariaLabel: '' });
    }
    if (this.instagram) {
      lista.push({
        icone: 'instagram',
        rotulo: 'Instagram',
        valor: usuarioInstagram(this.instagram) || 'Ver perfil',
        href: this.instagram,
        externo: true,
        ariaLabel: 'Abrir o Instagram (abre em nova aba)',
      });
    }
    return lista;
  }

  trackRotulo(_: number, c: CartaoContato): string {
    return c.rotulo;
  }
}
