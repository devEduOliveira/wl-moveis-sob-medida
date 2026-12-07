import { Pipe, PipeTransform } from '@angular/core';

import { ROTULOS_STATUS } from '../constants/rotulos.constant';
import { StatusTarefa } from '../enums/status-tarefa.enum';

/** Traduz o código de status da API para o texto da tela: `{{ tarefa.status | rotuloStatus }}`. */
@Pipe({ name: 'rotuloStatus' })
export class RotuloStatusPipe implements PipeTransform {
  transform(status: StatusTarefa): string {
    return ROTULOS_STATUS[status] || status;
  }
}
