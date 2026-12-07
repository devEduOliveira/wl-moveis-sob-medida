import { StatusTarefa } from '../enums/status-tarefa.enum';
import { RotuloStatusPipe } from './rotulo-status.pipe';

describe('RotuloStatusPipe', () => {
  const pipe = new RotuloStatusPipe();

  it('traduz cada status conhecido', () => {
    expect(pipe.transform(StatusTarefa.ABERTA)).toBe('Aberta');
    expect(pipe.transform(StatusTarefa.CONCLUIDA)).toBe('Concluída');
  });

  it('devolve o próprio código quando o status é desconhecido', () => {
    expect(pipe.transform('OUTRO' as StatusTarefa)).toBe('OUTRO');
  });
});
