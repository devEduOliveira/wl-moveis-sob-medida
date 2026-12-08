import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { Projeto } from '../models/projeto.model';
import { buscarProjeto } from '../portfolio.utils';

/** Página do projeto: visor com a foto grande e as miniaturas, descrição curta, o vídeo (só se houver um real) e o antes e depois (só se houver). Slug desconhecido = estado vazio com link de volta. */
@Component({
  selector: 'app-projeto-pagina',
  templateUrl: './projeto-pagina.component.html',
  styleUrls: ['./projeto-pagina.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjetoPaginaComponent {
  readonly projeto$: Observable<Projeto | null>;

  constructor(route: ActivatedRoute) {
    this.projeto$ = route.paramMap.pipe(map((p) => buscarProjeto(p.get('slug'))));
  }
}
