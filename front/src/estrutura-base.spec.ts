// Testes do card "Setup: projeto base". Lêem o projeto pela porta pública do build de testes (rotas do Router, módulos
// importáveis e arquivos lidos como texto via raw-loader), porque o Karma roda no navegador e não tem acesso ao disco.
// Não automatizáveis aqui (conferidos pelos comandos/portões da esteira):
//  - CA-1: `npm ci` + `ng build` com código de saída 0 é o próprio comando de build do gate.
//  - CA-5 (parte `prettier --check`): é um comando de CLI; os 4 arquivos de raiz do CA-5 já existem e já têm cobertura de fato.
//  - CA-9: o workflow vive em .github/ na raiz do repositório (fora do projeto Angular, fora do alcance do require.context); só se prova rodando o CI.
//  - CA-10: depende da URL real da Vercel respondendo 200.
import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { fakeAsync, flush, TestBed, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { AppRoutingModule } from './app/app-routing.module';

declare const require: {
  context(path: string, deep?: boolean, filter?: RegExp): { keys(): string[]; <T>(id: string): T };
};

// Arquivos de src (texto) e da raiz do repositório (texto).
const srcTexto = require.context('!!raw-loader!./app', true, /\.(ts|html|scss)$/);
const stylesTexto = require.context('!!raw-loader!./styles', true, /\.scss$/);
const assetsChaves = require.context('./assets', true, /.*/);
const raizTexto = require.context('!!raw-loader!../', false, /^\.\/(package\.json|README\.md|routes\.txt|vercel\.json)$/);
const configModulos = require.context('./app', true, /^\.\/core\/config\/site\.config\.ts$/);
const estruturaApp = require.context('./app', true, /^\.\/(core\/(services|config)|shared|features)\//);

function lerRaiz(nome: string): string {
  return raizTexto.keys().indexOf('./' + nome) >= 0 ? (raizTexto('./' + nome) as any).default ?? raizTexto('./' + nome) : '';
}
function texto(m: any): string {
  return typeof m === 'string' ? m : m && typeof m.default === 'string' ? m.default : '';
}

@Component({ selector: 'app-host-teste', template: '<router-outlet></router-outlet>' })
class HostComponent {}

function paginasLazy(): string[] {
  TestBed.configureTestingModule({ declarations: [HostComponent], imports: [AppRoutingModule, RouterTestingModule] });
  const router = TestBed.inject(Router);
  // /design-system é página interna (noindex, fora do routes.txt e sem a regra de "página vazia"): não conta como página do site.
  return router.config.filter((r) => !!r.loadChildren && r.path !== 'design-system').map((r) => r.path as string);
}

describe('Setup: projeto base', () => {
  describe('CA-2: dependências fixas', () => {
    it('CA-2: package.json fixa @angular/core e @angular/cli em 11.2.14', () => {
      const pkg = JSON.parse(lerRaiz('package.json'));
      expect(pkg.dependencies['@angular/core']).toBe('11.2.14');
      expect((pkg.devDependencies['@angular/cli'] ?? pkg.dependencies['@angular/cli'])).toBe('11.2.14');
    });

    it('CA-2: @nguniversal está nas dependências', () => {
      const pkg = JSON.parse(lerRaiz('package.json'));
      const todas = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
      expect(todas.filter((n) => n.indexOf('@nguniversal/') === 0).length).toBeGreaterThan(0);
    });
  });

  describe('CA-3: SharedModule e módulos lazy', () => {
    it('CA-3: existe SharedModule em shared/', () => {
      expect(srcTexto.keys()).toContain('./shared/shared.module.ts');
      expect(texto(srcTexto('./shared/shared.module.ts'))).toContain('export class SharedModule');
    });

    it('CA-3: há ao menos 2 páginas e cada uma é carregada por loadChildren', () => {
      expect(paginasLazy().length).toBeGreaterThanOrEqual(2);
    });

    it('CA-3: cada pasta de features/ tem uma rota lazy apontando para o seu módulo no app-routing', () => {
      const pastas = srcTexto
        .keys()
        .filter((k) => /^\.\/features\/[^/]+\/[^/]+\.module\.ts$/.test(k))
        .map((k) => k.split('/')[2]);
      const routing = texto(srcTexto('./app-routing.module.ts'));
      expect(pastas.length).toBeGreaterThanOrEqual(2);
      pastas.forEach((p) => expect(routing).toContain('./features/' + p + '/' + p + '.module'));
    });

    it('CA-3: o AppModule não importa módulos de features de forma estática (nada de chunk único)', () => {
      expect(texto(srcTexto('./app.module.ts'))).not.toMatch(/features\/[^'"]+\.module/);
    });
  });

  describe('CA-4: prerender gera um HTML por rota', () => {
    it('CA-4: routes.txt lista exatamente as rotas das páginas', () => {
      const linhas = lerRaiz('routes.txt')
        .split('\n')
        .map((l: string) => l.trim())
        .filter((l: string) => l.length > 0 && !l.startsWith('/portfolio/'))
        .sort();
      // /contato e /inicio não são mais páginas: redirecionam para a home, mas seguem prerenderizadas para valer em qualquer
      // hospedagem. A home é a rota '' (/) e a 404 é a '**', prerenderizada em /404 (vira o 404.html).
      const esperado = paginasLazy()
        .map((p) => (p === '**' ? '/404' : '/' + p))
        .concat('/contato', '/inicio')
        .sort();
      expect(esperado.length).toBeGreaterThanOrEqual(2);
      expect(linhas).toEqual(esperado);
    });

    it('CA-4: package.json tem script de prerender', () => {
      const scripts = JSON.parse(lerRaiz('package.json')).scripts;
      expect(Object.keys(scripts).filter((s) => /prerender/.test(s)).length).toBeGreaterThan(0);
    });
  });

  describe('CA-6: estrutura de pastas', () => {
    it('CA-6: existem core/services, core/config, shared e features com uma subpasta por página', () => {
      const chaves = estruturaApp.keys();
      expect(chaves.filter((k) => k.indexOf('./core/services/') === 0).length).toBeGreaterThan(0);
      expect(chaves.filter((k) => k.indexOf('./core/config/') === 0).length).toBeGreaterThan(0);
      expect(chaves.filter((k) => k.indexOf('./shared/') === 0).length).toBeGreaterThan(0);
      expect(chaves.filter((k) => k.indexOf('./features/') === 0).length).toBeGreaterThan(0);
    });

    it('CA-6: cada página lazy tem a sua subpasta em features/', () => {
      const pastas = estruturaApp
        .keys()
        .filter((k) => /^\.\/features\/[^/]+\/[^/]+\.module\.ts$/.test(k) && k.indexOf('./features/design-system/') !== 0);
      expect(pastas.length).toBe(paginasLazy().length);
    });

    it('CA-6: existe assets/conteudo', () => {
      expect(assetsChaves.keys().filter((k) => k.indexOf('./conteudo/') === 0).length).toBeGreaterThan(0);
    });

    it('CA-6: existe styles com o arquivo de tokens', () => {
      expect(stylesTexto.keys()).toContain('./_tokens.scss');
    });
  });

  describe('CA-7: rotas das páginas abrem vazias e sem erro no console', () => {
    it('CA-7: cada página lazy abre sem console.error e sem conteúdo', fakeAsync(() => {
      // /mostruario e /orcamento têm conteúdo próprio: ficam fora da regra de "página vazia", mas estão no routes.txt.
      const paginas = paginasLazy().filter((p) => p !== 'mostruario' && p !== 'orcamento');
      expect(paginas.length).toBeGreaterThanOrEqual(2);
      const erro = spyOn(console, 'error');
      const fixture = TestBed.createComponent(HostComponent);
      const router = TestBed.inject(Router);
      const location = TestBed.inject(Location);
      paginas.forEach((p) => {
        router.navigateByUrl(p === '**' ? '/endereco-que-nao-existe' : '/' + p);
        tick();
        fixture.detectChanges();
        tick();
        expect(location.path().replace(/^\/$/, '')).toBe(p === '' ? '' : p === '**' ? '/endereco-que-nao-existe' : '/' + p);
        const saida = fixture.nativeElement.querySelector('router-outlet');
        const roteado = saida.nextElementSibling;
        expect(roteado).not.toBeNull();
        // a home (Card 2) e o portfólio (Card 3) ganharam conteúdo; as demais seguem vazias
        if (['', 'inicio', 'portfolio', 'sobre', 'depoimentos', 'faq', 'contato', '**'].indexOf(p) < 0) {
          expect((roteado.textContent || '').trim()).toBe('');
        }
      });
      flush(); // descarta timers de páginas com conteúdo
      expect(erro).not.toHaveBeenCalled();
    }));
  });

  describe('CA-8: config única', () => {
    function folhas(obj: any, prefixo = ''): Array<[string, string]> {
      const out: Array<[string, string]> = [];
      Object.keys(obj || {}).forEach((k) => {
        const v = obj[k];
        if (typeof v === 'string') out.push([prefixo + k, v]);
        else if (v && typeof v === 'object') out.push(...folhas(v, prefixo + k + '.'));
      });
      return out;
    }
    function configFolhas(): Array<[string, string]> {
      expect(configModulos.keys()).toEqual(['./core/config/site.config.ts']);
      return folhas(configModulos('./core/config/site.config.ts'));
    }

    it('CA-8: site.config.ts exporta telefone, WhatsApp, endereço, Instagram e URL do site, todos preenchidos', () => {
      const f = configFolhas();
      [/tel|fone/i, /whats/i, /endere/i, /insta/i, /url|site/i].forEach((re) => {
        const achado = f.filter(([k, v]) => re.test(k) && v.trim().length > 0);
        expect(achado.length).withContext(String(re)).toBeGreaterThan(0);
      });
    });

    it('CA-8: nenhum outro arquivo (fora specs) repete os valores da config', () => {
      // Nomes de lugar (bairro, cidade, UF e cidades atendidas) são palavras comuns no conteúdo: ficam fora da regra.
      const valores = configFolhas()
        .filter(([k]) => !/(^|\.)(enderecoPostal\.(bairro|cidade|uf)|areaAtendida\.\d+)$/.test(k))
        .map(([, v]) => v.trim())
        .filter((v) => v.length >= 5);
      expect(valores.length).toBeGreaterThanOrEqual(5);
      const repetidos: string[] = [];
      srcTexto
        .keys()
        .filter((k) => !/\.spec\.ts$/.test(k) && k !== './core/config/site.config.ts')
        .forEach((k) => valores.forEach((v) => texto(srcTexto(k)).indexOf(v) >= 0 && repetidos.push(k + ' -> ' + v)));
      expect(repetidos).toEqual([]);
    });
  });

  describe('CA-11: README', () => {
    it('CA-11: README tem seções de como rodar, como trocar conteúdo e como publicar', () => {
      const titulos = lerRaiz('README.md')
        .split('\n')
        .filter((l: string) => /^#{1,4}\s/.test(l))
        .join('\n')
        .toLowerCase();
      expect(titulos).toMatch(/como rodar/);
      expect(titulos).toMatch(/(trocar|alterar|editar) (o )?conte[úu]do/);
      expect(titulos).toMatch(/(como )?publicar/);
    });
  });

  describe('CA-12: só tokens de cor, fonte e espaçamento', () => {
    function scssForaDosTokens(): Array<[string, string]> {
      const lista: Array<[string, string]> = [];
      stylesTexto.keys().filter((k) => k !== './_tokens.scss').forEach((k) => lista.push(['styles/' + k, texto(stylesTexto(k))]));
      srcTexto.keys().filter((k) => /\.scss$/.test(k)).forEach((k) => lista.push(['app/' + k, texto(srcTexto(k))]));
      return lista;
    }
    const semComentario = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

    it('CA-12: o arquivo styles/_tokens.scss define cores, fontes e espaçamentos', () => {
      expect(stylesTexto.keys()).toContain('./_tokens.scss');
      const t = texto(stylesTexto('./_tokens.scss'));
      expect(t).toMatch(/#[0-9a-fA-F]{3,8}\b/);
      expect(t).toMatch(/font|fonte/i);
      expect(t).toMatch(/espa|space|spacing/i);
    });

    // CA-11
    it('CA-12: nenhuma cor hexadecimal fora do arquivo de tokens', () => {
      const achados = scssForaDosTokens().filter(([, c]) => /#[0-9a-fA-F]{3,8}\b/.test(semComentario(c))).map(([n]) => n);
      expect(achados).toEqual([]);
    });

    // CA-11
    it('CA-12: nenhum espaçamento literal (margin/padding/gap com px, rem ou em) fora dos tokens', () => {
      const re = /(margin|padding|gap)[a-z-]*\s*:[^;{}]*\d(px|rem|em)\b/;
      const achados = scssForaDosTokens().filter(([, c]) => re.test(semComentario(c))).map(([n]) => n);
      expect(achados).toEqual([]);
    });

    // CA-11
    it('CA-12: font-family e font-size não usam valor literal fora dos tokens', () => {
      const re = /font-(family|size)\s*:\s*(?!\s*(\$|var\())[^;]+;/;
      const achados = scssForaDosTokens().filter(([, c]) => re.test(semComentario(c))).map(([n]) => n);
      expect(achados).toEqual([]);
    });
  });

  describe('CA-13: 360px e foco visível', () => {
    it('CA-13: os estilos globais definem foco visível sem remover o outline', () => {
      const global = stylesTexto.keys().map((k) => texto(stylesTexto(k))).join('\n');
      expect(global).toMatch(/:focus-visible\s*\{[^}]*outline\s*:\s*(?!none|0)[^;}]+/);
      expect(global).not.toMatch(/outline\s*:\s*(none|0)\s*[;}]/);
    });

    it('CA-13: em 360px de largura nenhuma página tem rolagem horizontal', fakeAsync(() => {
      // /mostruario e /orcamento têm conteúdo próprio: ficam fora da regra de "página vazia", mas estão no routes.txt.
      const paginas = paginasLazy().filter((p) => p !== 'mostruario' && p !== 'orcamento');
      expect(paginas.length).toBeGreaterThanOrEqual(2);
      const moldura = document.createElement('div');
      moldura.style.width = '360px';
      moldura.style.overflowX = 'auto';
      document.body.appendChild(moldura);
      try {
        const fixture = TestBed.createComponent(HostComponent);
        moldura.appendChild(fixture.nativeElement);
        const router = TestBed.inject(Router);
        paginas.forEach((p) => {
          router.navigateByUrl(p === '**' ? '/endereco-que-nao-existe' : '/' + p);
          tick();
          fixture.detectChanges();
          tick();
          expect(moldura.scrollWidth).withContext(p).toBeLessThanOrEqual(360);
        });
        flush();
      } finally {
        document.body.removeChild(moldura);
      }
    }));
  });
});
