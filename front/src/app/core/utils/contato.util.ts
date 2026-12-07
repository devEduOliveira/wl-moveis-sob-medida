/** Só os dígitos de um texto (remove espaços, parênteses e hífen). */
export function somenteDigitos(valor: string | null | undefined): string {
  return (valor || '').replace(/\D/g, '');
}

/** Dígitos com código do país (55): acrescenta quando o número vem só com DDD + telefone (10 ou 11 dígitos). */
export function digitosComPais(valor: string | null | undefined): string {
  const d = somenteDigitos(valor);
  if (d === '') {
    return '';
  }
  return d.length <= 11 ? `55${d}` : d;
}

/** Link `tel:` com `+` e código do país; vazio quando não há número. */
export function linkTel(telefone: string | null | undefined): string {
  const d = digitosComPais(telefone);
  return d === '' ? '' : `tel:+${d}`;
}

/** Link de conversa do WhatsApp a partir do número ou de uma URL `wa.me/<número>`; vazio quando não há número. */
export function linkWhatsapp(whatsapp: string | null | undefined): string {
  const d = digitosComPais(whatsapp);
  return d === '' ? '' : `https://wa.me/${d}`;
}

/** "@usuario" a partir da URL do perfil do Instagram; vazio quando não dá para extrair. */
export function usuarioInstagram(url: string | null | undefined): string {
  const m = /instagram\.com\/([^/?#\s]+)/i.exec(url || '');
  return m ? `@${m[1]}` : '';
}
