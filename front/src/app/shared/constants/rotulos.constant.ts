import { StatusTarefa } from '../enums/status-tarefa.enum';

/** Texto de cada status na tela. Constantes compartilhadas ficam aqui, não espalhadas pelos componentes. */
export const ROTULOS_STATUS: Record<StatusTarefa, string> = {
  [StatusTarefa.ABERTA]: 'Aberta',
  [StatusTarefa.CONCLUIDA]: 'Concluída',
};
