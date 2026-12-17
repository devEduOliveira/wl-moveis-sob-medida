import { SITE_CONFIG } from '../config/site.config';

/** SEO de uma página. `caminho` é o da URL canônica (ex.: '/portfolio'); `imagem` é relativa à raiz do site (JPG 1200x630). */
export interface Seo {
  titulo: string;
  descricao: string;
  caminho: string;
  imagem?: string;
  imagemAlt?: string;
  tipo?: 'website' | 'article';
  /** Página que não deve ir para o índice dos buscadores (ex.: 404). */
  semIndice?: boolean;
}

/** URL absoluta a partir de `urlSite`. A home fica com a barra final ('https://dominio/'). */
export function urlAbsoluta(caminho: string): string {
  const base = SITE_CONFIG.urlSite.replace(/\/+$/, '');
  const resto = caminho.startsWith('/') ? caminho : '/' + caminho;
  return base + resto;
}

/** Dados estruturados da empresa (schema.org HomeAndConstructionBusiness), montados só a partir do SITE_CONFIG. */
export function dadosEstruturadosEmpresa(): Record<string, unknown> {
  const s = SITE_CONFIG;
  const e = s.enderecoPostal;
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    '@id': urlAbsoluta('/#empresa'),
    name: s.nome,
    description: s.descricao,
    url: urlAbsoluta('/'),
    logo: urlAbsoluta('/assets/icones/icone-512.png'),
    image: urlAbsoluta(s.imagemCompartilhamento),
    telephone: s.telefoneInternacional,
    email: s.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: e.rua,
      addressLocality: e.cidade,
      addressRegion: e.uf,
      postalCode: e.cep,
      addressCountry: 'BR',
    },
    areaServed: s.areaAtendida.map((cidade) => ({ '@type': 'City', name: cidade })),
    openingHoursSpecification: s.horarios.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.dias,
      opens: h.abre,
      closes: h.fecha,
    })),
    sameAs: [s.instagram],
    knowsAbout: ['móveis planejados', 'móveis sob medida', 'marcenaria em MDF', 'cozinha planejada', 'guarda-roupa planejado', 'closet planejado'],
  };
}
