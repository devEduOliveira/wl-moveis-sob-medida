import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';

import { SITE_CONFIG } from '../config/site.config';
import { dadosEstruturadosEmpresa, Seo, urlAbsoluta } from './seo.utils';

const ID_JSON_LD = 'ld-empresa';

/**
 * Title, meta description, canonical, Open Graph e Twitter Card de cada página, mais o JSON-LD da empresa.
 * As rotas fixas declaram `data: { seo }`; páginas com conteúdo dinâmico (o projeto) chamam `definir` elas mesmas.
 * No prerender tudo isso é gravado no HTML de cada rota; no navegador as mesmas tags são atualizadas (nada é duplicado).
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(
    private readonly titulo: Title,
    private readonly meta: Meta,
    private readonly router: Router,
    @Inject(DOCUMENT) private readonly documento: Document
  ) {}

  /** Liga o SEO às rotas. Chamado uma vez, no início do app. */
  iniciar(): void {
    this.inserirJsonLd();
    this.nome('theme-color', SITE_CONFIG.corTema);
    this.router.events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd)).subscribe(() => {
      const seo = this.seoDaRota(this.router.routerState.snapshot.root);
      if (seo) {
        this.definir(seo);
      }
    });
  }

  definir(seo: Seo): void {
    const site = SITE_CONFIG;
    const titulo = seo.titulo === site.nome ? site.nome : `${seo.titulo} | ${site.nome}`;
    const url = urlAbsoluta(seo.caminho);
    const imagem = urlAbsoluta(seo.imagem || site.imagemCompartilhamento);
    const imagemAlt = seo.imagemAlt || site.nome;

    this.titulo.setTitle(titulo);
    this.nome('description', seo.descricao);
    this.nome('robots', seo.semIndice ? 'noindex, follow' : 'index, follow');
    this.canonical(url);

    this.propriedade('og:site_name', site.nome);
    this.propriedade('og:locale', 'pt_BR');
    this.propriedade('og:type', seo.tipo || 'website');
    this.propriedade('og:title', titulo);
    this.propriedade('og:description', seo.descricao);
    this.propriedade('og:url', url);
    this.propriedade('og:image', imagem);
    this.propriedade('og:image:secure_url', imagem);
    this.propriedade('og:image:type', 'image/jpeg');
    this.propriedade('og:image:width', '1200');
    this.propriedade('og:image:height', '630');
    this.propriedade('og:image:alt', imagemAlt);

    this.nome('twitter:card', 'summary_large_image');
    this.nome('twitter:title', titulo);
    this.nome('twitter:description', seo.descricao);
    this.nome('twitter:image', imagem);
    this.nome('twitter:image:alt', imagemAlt);
  }

  /** O `data.seo` da rota mais profunda que tiver um. */
  private seoDaRota(rota: ActivatedRouteSnapshot): Seo | null {
    let atual: ActivatedRouteSnapshot | null = rota;
    let achado: Seo | null = null;
    while (atual) {
      if (atual.data && atual.data.seo) {
        achado = atual.data.seo as Seo;
      }
      atual = atual.firstChild;
    }
    return achado;
  }

  private nome(name: string, content: string): void {
    this.meta.updateTag({ name, content }, `name="${name}"`);
  }

  private propriedade(property: string, content: string): void {
    this.meta.updateTag({ property, content }, `property="${property}"`);
  }

  private canonical(url: string): void {
    let link = this.documento.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.documento.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.documento.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  /** O JSON-LD é o mesmo em todas as páginas: o prerender grava no HTML e o navegador só reaproveita o que já veio. */
  private inserirJsonLd(): void {
    let script = this.documento.getElementById(ID_JSON_LD);
    if (!script) {
      script = this.documento.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('id', ID_JSON_LD);
      this.documento.head.appendChild(script);
    }
    script.textContent = JSON.stringify(dadosEstruturadosEmpresa());
  }
}
