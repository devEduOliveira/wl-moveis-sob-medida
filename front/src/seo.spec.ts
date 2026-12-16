// SEO por página: SeoService (title, meta, canonical, Open Graph, Twitter Card e JSON-LD), SEO_ROTAS e o SEO dos projetos.
import { DOCUMENT } from '@angular/common';
import { Component } from '@angular/core';
import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { SITE_CONFIG } from './app/core/config/site.config';
import { SEO_ROTAS } from './app/core/seo/seo.rotas';
import { SeoService } from './app/core/seo/seo.service';
import { dadosEstruturadosEmpresa, urlAbsoluta } from './app/core/seo/seo.utils';

import { PROJETOS } from './app/features/portfolio/portfolio.conteudo';
import { imagemCompartilhamento, seoDoProjeto } from './app/features/portfolio/portfolio.utils';

@Component({ template: '' })
class VaziaComponent {}

describe('SeoService', () => {
  let doc: Document;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VaziaComponent],
      imports: [
        RouterTestingModule.withRoutes([
          { path: '', component: VaziaComponent, data: { seo: SEO_ROTAS.inicio } },
          { path: 'faq', component: VaziaComponent, data: { seo: SEO_ROTAS.faq } },
          { path: 'sem-seo', component: VaziaComponent },
        ]),
      ],
    });
    doc = TestBed.inject(DOCUMENT);
  });

  afterEach(() => {
    doc.head.querySelectorAll('link[rel="canonical"], #ld-empresa').forEach((el) => el.remove());
  });

  const meta = (seletor: string) => doc.head.querySelector(`meta[${seletor}]`)?.getAttribute('content');

  it('aplica title, description, canonical, Open Graph e Twitter Card da rota', fakeAsync(() => {
    TestBed.inject(SeoService).iniciar();
    TestBed.inject(Router).navigateByUrl('/faq');
    tick();
    expect(TestBed.inject(Title).getTitle()).toBe('Perguntas frequentes | WL Móveis sob Medida');
    expect(meta('name="description"')).toBe(SEO_ROTAS.faq.descricao);
    expect(doc.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(SITE_CONFIG.urlSite + '/faq');
    expect(meta('property="og:url"')).toBe(SITE_CONFIG.urlSite + '/faq');
    expect(meta('property="og:title"')).toBe('Perguntas frequentes | WL Móveis sob Medida');
    expect(meta('property="og:image"')).toBe(SITE_CONFIG.urlSite + SITE_CONFIG.imagemCompartilhamento);
    expect(meta('name="twitter:card"')).toBe('summary_large_image');
  }));

  it('não duplica tags ao trocar de página e mantém a anterior numa rota sem SEO', fakeAsync(() => {
    TestBed.inject(SeoService).iniciar();
    const router = TestBed.inject(Router);
    router.navigateByUrl('/faq');
    tick();
    router.navigateByUrl('/');
    tick();
    expect(doc.head.querySelectorAll('link[rel="canonical"]').length).toBe(1);
    expect(doc.head.querySelectorAll('meta[property="og:title"]').length).toBe(1);
    expect(doc.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(SITE_CONFIG.urlSite + '/');
    router.navigateByUrl('/sem-seo');
    tick();
    expect(meta('name="description"')).toBe(SEO_ROTAS.inicio.descricao);
  }));

  it('insere um único JSON-LD da empresa, lido do SITE_CONFIG', () => {
    const seo = TestBed.inject(SeoService);
    seo.iniciar();
    seo.iniciar();
    const scripts = doc.head.querySelectorAll('script[type="application/ld+json"]');
    expect(scripts.length).toBe(1);
    const dados = JSON.parse(scripts[0].textContent || '{}');
    expect(dados.name).toBe(SITE_CONFIG.nome);
    expect(dados.telephone).toBe(SITE_CONFIG.telefoneInternacional);
    expect(dados.address.addressLocality).toBe(SITE_CONFIG.enderecoPostal.cidade);
    expect(dados['@type']).toContain('HomeAndConstructionBusiness');
  });

  it('a 404 vai com noindex', () => {
    TestBed.inject(SeoService).definir(SEO_ROTAS.naoEncontrada);
    expect(meta('name="robots"')).toBe('noindex, follow');
  });
});

describe('seo.utils', () => {
  it('monta URLs absolutas a partir do urlSite', () => {
    expect(urlAbsoluta('/')).toBe(SITE_CONFIG.urlSite + '/');
    expect(urlAbsoluta('portfolio')).toBe(SITE_CONFIG.urlSite + '/portfolio');
  });

  it('o JSON-LD usa só o domínio do urlSite', () => {
    const texto = JSON.stringify(dadosEstruturadosEmpresa());
    const urls = texto.match(/https:\/\/[^"]+/g) || [];
    urls.filter((u) => !u.includes('instagram.com') && !u.includes('schema.org')).forEach((u) => expect(u.startsWith(SITE_CONFIG.urlSite)).toBe(true));
  });

  it('cada página fixa tem title e description próprios, com description de até 160 caracteres', () => {
    const paginas = Object.values(SEO_ROTAS);
    expect(new Set(paginas.map((p) => p.titulo)).size).toBe(paginas.length);
    expect(new Set(paginas.map((p) => p.descricao)).size).toBe(paginas.length);
    paginas.forEach((p) => expect(p.descricao.length).toBeLessThanOrEqual(160));
  });
});

describe('SEO das páginas de projeto', () => {
  it('cada projeto tem title, description e canonical próprios', () => {
    const seos = PROJETOS.map(seoDoProjeto);
    expect(new Set(seos.map((s) => s.titulo)).size).toBe(PROJETOS.length);
    expect(new Set(seos.map((s) => s.descricao)).size).toBe(PROJETOS.length);
    seos.forEach((s, i) => {
      expect(s.caminho).toBe('/portfolio/' + PROJETOS[i].slug);
      expect(s.descricao.length).toBeLessThanOrEqual(160);
    });
  });

  it('existe a imagem de compartilhamento (JPG) de cada projeto', async () => {
    for (const p of PROJETOS) {
      const resposta = await fetch(imagemCompartilhamento(p.slug), { method: 'HEAD' });
      expect(resposta.ok).withContext(p.slug).toBe(true);
    }
  });
});
