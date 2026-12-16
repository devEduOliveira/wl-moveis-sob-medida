import { NomeIcone } from '@shared/components/icone/icone.component';
import { foto } from '@shared/constants/fotos.constant';

/** Conteúdo de EXEMPLO (textos). Os números da faixa ficam em core/config/site.config.ts. As fotos são de assets/img. */
export const HERO_SOBRE = {
  titulo: 'Sobre a WL Móveis',
  linha: 'Marcenaria própria, do desenho à instalação.',
  foto: foto('sobre/home-office-painel-led'),
};

export const INTRO = 'Móveis de MDF sob medida. Quem desenha o projeto acompanha até a entrega.';

export interface Etapa {
  icone: NomeIcone;
  titulo: string;
  texto: string;
}

export const ETAPAS: Etapa[] = [
  { icone: 'regua', titulo: 'Medição', texto: 'Visitamos o local e medimos tudo.' },
  { icone: 'cubo', titulo: 'Projeto 3D', texto: 'Você vê o móvel antes de aprovar.' },
  { icone: 'serra', titulo: 'Fabricação', texto: 'Corte e acabamento na nossa oficina.' },
  { icone: 'ferramenta', titulo: 'Instalação', texto: 'Montamos, conferimos e deixamos limpo.' },
];

export const OFICINA = {
  titulo: 'Nossa oficina',
  texto: 'Pequena de propósito. Cada peça é conferida antes de sair. Venha ver as amostras de perto.',
  foto: foto('sobre/marceneiro-aplainando-madeira'),
};

export const CHAMADA = {
  titulo: 'Peça seu orçamento',
  texto: 'Conte o que você precisa.',
  botao: 'Solicitar um Orçamento',
};
