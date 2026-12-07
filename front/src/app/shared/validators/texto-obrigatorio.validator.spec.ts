import { FormControl } from '@angular/forms';

import { textoObrigatorio } from './texto-obrigatorio.validator';

describe('textoObrigatorio', () => {
  it('aceita texto com conteúdo', () => {
    expect(textoObrigatorio(new FormControl('a'))).toBeNull();
    expect(textoObrigatorio(new FormControl('  a  '))).toBeNull();
  });

  it('recusa vazio, só espaços e valor que não é texto', () => {
    expect(textoObrigatorio(new FormControl(''))).toEqual({ textoObrigatorio: true });
    expect(textoObrigatorio(new FormControl('   '))).toEqual({ textoObrigatorio: true });
    expect(textoObrigatorio(new FormControl(null))).toEqual({ textoObrigatorio: true });
    expect(textoObrigatorio(new FormControl(5))).toEqual({ textoObrigatorio: true });
  });
});
