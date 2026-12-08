import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { SITE_CONFIG } from '@core/config/site.config';
import { SharedModule } from '@shared/shared.module';
import { ETAPAS } from './sobre.conteudo';
import { SobrePaginaComponent } from './sobre-pagina.component';

describe('SobrePaginaComponent', () => {
  function criar(): HTMLElement {
    TestBed.configureTestingModule({ declarations: [SobrePaginaComponent], imports: [SharedModule, RouterTestingModule] });
    const f = TestBed.createComponent(SobrePaginaComponent);
    f.detectChanges();
    return f.nativeElement as HTMLElement;
  }
  const textos = (el: HTMLElement, seletor: string) => Array.from(el.querySelectorAll(seletor)).map((e) => (e.textContent || '').trim());

  it('abre com a foto, o título e uma linha, seguidos das seções na ordem', () => {
    const el = criar();
    expect(el.querySelector('.hero img')).not.toBeNull();
    expect(textos(el, '.hero h1')).toEqual(['Sobre a WL Móveis']);
    expect(textos(el, 'h2')).toEqual(['Como trabalhamos', 'Em números', 'Nossa oficina', 'Peça seu orçamento']);
  });

  it('mostra as quatro etapas, cada uma com ícone e uma frase', () => {
    const el = criar();
    expect(textos(el, '.etapa h3')).toEqual(['Medição', 'Projeto 3D', 'Fabricação', 'Instalação']);
    expect(el.querySelectorAll('.etapa app-icone svg path').length).toBeGreaterThanOrEqual(ETAPAS.length);
  });

  it('os três números vêm do site.config', () => {
    const n = SITE_CONFIG.numeros;
    expect(textos(criar(), '.numero__valor')).toEqual([n.anosExperiencia, n.projetosEntregues, n.garantia]);
  });

  it('a oficina é um bloco com uma foto e o fim chama para o orçamento', () => {
    const el = criar();
    expect(el.querySelectorAll('.oficina img').length).toBe(1);
    expect((el.querySelector('.chamada a') as HTMLAnchorElement).getAttribute('href')).toBe('/orcamento');
  });
});
