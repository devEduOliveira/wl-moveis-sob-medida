import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { ComponentesLayoutModule } from './componentes-layout.module';
import { HeaderComponent } from './components/header/header.component';

// O CoreModule importa só este módulo (e não o SharedModule): tudo o que o cabeçalho e o rodapé usam precisa estar declarado aqui.
describe('ComponentesLayoutModule', () => {
  it('sozinho, monta o cabeçalho com o botão "Orçamento" estilizado e os ícones', () => {
    TestBed.configureTestingModule({ imports: [ComponentesLayoutModule, RouterTestingModule] });
    const f = TestBed.createComponent(HeaderComponent);
    f.componentInstance.marca = 'WL Móveis';
    f.componentInstance.whatsapp = '5511900000000';
    f.componentInstance.acao = { rotulo: 'Orçamento', rota: '/orcamento' };
    f.detectChanges();
    const el = f.nativeElement as HTMLElement;
    const acao = el.querySelector('.cabecalho__acao') as HTMLElement;
    expect(acao.classList).toContain('botao');
    expect(acao.classList).toContain('botao--primario');
    expect(el.querySelector('app-icone svg')).not.toBeNull();
  });
});
