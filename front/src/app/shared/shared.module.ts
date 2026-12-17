import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AccordionComponent } from './components/accordion/accordion.component';
import { AntesDepoisComponent } from './components/antes-depois/antes-depois.component';
import { BadgeAmbienteComponent } from './components/badge-ambiente/badge-ambiente.component';
import { BlocoContatoComponent } from './components/bloco-contato/bloco-contato.component';
import { BotaoComponent } from './components/botao/botao.component';
import { CarrosselFocoComponent } from './components/carrossel-foco/carrossel-foco.component';
import { CampoComponent } from './components/campo/campo.component';
import { CarrosselAntesDepoisComponent } from './components/carrossel-antes-depois/carrossel-antes-depois.component';
import { CardDepoimentoComponent } from './components/card-depoimento/card-depoimento.component';
import { CardMaterialComponent } from './components/card-material/card-material.component';
import { CardProjetoComponent } from './components/card-projeto/card-projeto.component';
import { ChipFiltroComponent } from './components/chip-filtro/chip-filtro.component';
import { EstadoVazioComponent } from './components/estado-vazio/estado-vazio.component';
import { EstrelasComponent } from './components/estrelas/estrelas.component';
import { ComponentesLayoutModule } from './componentes-layout.module';
import { MapaSobDemandaComponent } from './components/mapa-sob-demanda/mapa-sob-demanda.component';
import { SecaoComponent } from './components/secao/secao.component';
import { AutofocoDirective } from './directives/autofoco.directive';
import { ControleCampoDirective } from './directives/controle-campo.directive';
import { ParallaxDirective } from './directives/parallax.directive';
import { RevelarDirective } from './directives/revelar.directive';
import { RotuloStatusPipe } from './pipes/rotulo-status.pipe';

const DECLARACOES = [
  EstadoVazioComponent,
  BotaoComponent,
  CampoComponent,
  CarrosselFocoComponent,
  CarrosselAntesDepoisComponent,
  CardProjetoComponent,
  CardMaterialComponent,
  CardDepoimentoComponent,
  BadgeAmbienteComponent,
  BlocoContatoComponent,
  EstrelasComponent,
  AccordionComponent,
  AntesDepoisComponent,
  ChipFiltroComponent,
  SecaoComponent,
  MapaSobDemandaComponent,
  AutofocoDirective,
  ControleCampoDirective,
  ParallaxDirective,
  RevelarDirective,
  RotuloStatusPipe,
];

/** Peças reutilizáveis. Cada feature importa este módulo; ele não tem providers (serviços singleton ficam no core). */
@NgModule({
  declarations: DECLARACOES,
  imports: [CommonModule, RouterModule, ComponentesLayoutModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  exports: [CommonModule, FormsModule, ReactiveFormsModule, ComponentesLayoutModule, ...DECLARACOES],
})
export class SharedModule {}
