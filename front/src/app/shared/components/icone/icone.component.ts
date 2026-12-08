import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export type NomeIcone =
  | 'whatsapp'
  | 'telefone'
  | 'email'
  | 'endereco'
  | 'instagram'
  | 'relogio'
  | 'seta-esquerda'
  | 'seta-direita'
  | 'fechar'
  | 'upload'
  | 'check'
  | 'lixeira'
  | 'sol'
  | 'lua'
  | 'regua'
  | 'cubo'
  | 'serra'
  | 'ferramenta';

/**
 * Ícone SVG de traço (24x24), decorativo (`aria-hidden`): quem usa deve ter um texto ao lado ou `aria-label` no botão/link.
 * Herda a cor do texto (`currentColor`), o tamanho de `--icone-tamanho` (padrão 1.5rem) e o traço de `--icone-traco`.
 */
@Component({
  selector: 'app-icone',
  templateUrl: './icone.component.html',
  styleUrls: ['./icone.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconeComponent {
  @Input() nome: NomeIcone = 'check';
}
