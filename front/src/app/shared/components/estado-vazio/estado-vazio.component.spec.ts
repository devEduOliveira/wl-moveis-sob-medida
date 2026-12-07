import { TestBed } from '@angular/core/testing';

import { EstadoVazioComponent } from './estado-vazio.component';

describe('EstadoVazioComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({ declarations: [EstadoVazioComponent] }));

  it('mostra a mensagem padrão', () => {
    const f = TestBed.createComponent(EstadoVazioComponent);
    f.detectChanges();
    expect(f.nativeElement.textContent.trim()).toBe('Nada por aqui ainda.');
  });

  it('mostra a mensagem recebida por @Input', () => {
    const f = TestBed.createComponent(EstadoVazioComponent);
    f.componentInstance.mensagem = 'Sem tarefas';
    f.detectChanges();
    expect(f.nativeElement.querySelector('p.vazio').textContent).toBe('Sem tarefas');
  });
});
