import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { IconeComponent } from './components/icone/icone.component';
import { WhatsappFlutuanteComponent } from './components/whatsapp-flutuante/whatsapp-flutuante.component';

const DECLARACOES = [HeaderComponent, FooterComponent, WhatsappFlutuanteComponent, IconeComponent];

/**
 * Só o que o layout usa em toda página (cabeçalho, rodapé, WhatsApp e ícones). O CoreModule importa este módulo, e não o
 * SharedModule inteiro: assim formulários, carrosséis e cards ficam nos chunks lazy das páginas, fora do main.js.
 * O SharedModule reexporta este módulo, então as features continuam importando só o SharedModule.
 */
@NgModule({
  declarations: DECLARACOES,
  imports: [CommonModule, RouterModule],
  exports: DECLARACOES,
})
export class ComponentesLayoutModule {}
