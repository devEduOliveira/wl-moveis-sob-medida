import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ConfigService } from '@core/services/config.service';
import { imagemResponsiva } from '@core/utils/imagem.util';
import { CHAMADA, ETAPAS, HERO_SOBRE, INTRO, OFICINA } from './sobre.conteudo';

/** Sobre: foto de abertura, intro curta, as quatro etapas, números em faixa, a oficina e a chamada para o orçamento. */
@Component({
  selector: 'app-sobre-pagina',
  templateUrl: './sobre-pagina.component.html',
  styleUrls: ['./sobre-pagina.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SobrePaginaComponent {
  readonly hero = HERO_SOBRE;
  readonly intro = INTRO;
  readonly etapas = ETAPAS;
  readonly oficina = OFICINA;
  readonly chamada = CHAMADA;
  readonly foto = imagemResponsiva;
  readonly numeros: { valor: string; rotulo: string }[];

  constructor(config: ConfigService) {
    const n = config.site.numeros;
    this.numeros = [
      { valor: n.anosExperiencia, rotulo: 'anos de experiência' },
      { valor: n.projetosEntregues, rotulo: 'projetos entregues' },
      { valor: n.garantia, rotulo: 'de garantia' },
    ];
  }
}
