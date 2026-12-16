import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Endereço inexistente: explica e oferece os dois caminhos mais procurados. Vai com `noindex` (SEO_ROTAS.naoEncontrada). */
@Component({
  selector: 'app-nao-encontrada-pagina',
  templateUrl: './nao-encontrada-pagina.component.html',
  styleUrls: ['./nao-encontrada-pagina.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NaoEncontradaPaginaComponent {}
