import { AbstractControl, ValidationErrors } from '@angular/forms';

import { digitosComPais } from '@core/utils/contato.util';
import { DadosOrcamento, MAX_BYTES_FOTO, MAX_FOTOS, TIPOS_FOTO } from './orcamento.models';

/** Telefone brasileiro: DDD + 8 ou 9 dígitos (10 ou 11 números), com ou sem máscara. */
export function telefoneBr(controle: AbstractControl): ValidationErrors | null {
  const digitos = String(controle.value || '').replace(/\D/g, '');
  return digitos.length === 10 || digitos.length === 11 ? null : { telefoneBr: true };
}

export function tamanhoLegivel(bytes: number): string {
  return bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export interface ResultadoFotos {
  aceitas: File[];
  erros: string[];
}

/** Separa as fotos escolhidas em aceitas e recusadas (tipo, tamanho e quantidade máxima), com a mensagem de cada recusa. */
export function selecionarFotos(atuais: number, novas: File[]): ResultadoFotos {
  const aceitas: File[] = [];
  const erros: string[] = [];
  novas.forEach((f) => {
    if (TIPOS_FOTO.indexOf(f.type) < 0) {
      erros.push(`"${f.name}" não é uma foto JPG, PNG ou WebP.`);
    } else if (f.size > MAX_BYTES_FOTO) {
      erros.push(`"${f.name}" tem ${tamanhoLegivel(f.size)}; o limite é ${tamanhoLegivel(MAX_BYTES_FOTO)} por foto.`);
    } else if (atuais + aceitas.length >= MAX_FOTOS) {
      erros.push(`"${f.name}" ficou de fora: o máximo é de ${MAX_FOTOS} fotos.`);
    } else {
      aceitas.push(f);
    }
  });
  return { aceitas, erros };
}

/** Mensagem do WhatsApp com os dados preenchidos (as fotos não vão no link: a pessoa anexa na conversa). */
export function montarMensagemWhatsapp(d: DadosOrcamento, nFotos: number): string {
  const linhas = ['Olá! Gostaria de pedir um orçamento de móveis sob medida.', '', `Nome: ${d.nome.trim()}`, `Telefone: ${d.telefone.trim()}`];
  if (d.email.trim()) {
    linhas.push(`E-mail: ${d.email.trim()}`);
  }
  linhas.push(`Ambiente: ${d.ambiente}`);
  if (d.medidas.trim()) {
    linhas.push(`Medidas aproximadas: ${d.medidas.trim()}`);
  }
  linhas.push('', `O que preciso: ${d.descricao.trim()}`);
  if (nFotos > 0) {
    linhas.push('', `Tenho ${nFotos} ${nFotos === 1 ? 'foto' : 'fotos'} do local para enviar aqui na conversa.`);
  }
  return linhas.join('\n');
}

/** Link `wa.me` (com o texto pronto) para o número do WhatsApp do site; vazio se não houver número. */
export function linkWhatsappComTexto(whatsapp: string, texto: string): string {
  const numero = digitosComPais(whatsapp);
  return numero ? `https://wa.me/${numero}?text=${encodeURIComponent(texto)}` : '';
}
