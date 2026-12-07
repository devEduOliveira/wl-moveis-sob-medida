/** Funções puras (sem Angular, sem estado): fáceis de testar. Ex.: formata uma data ISO como dd/mm/aaaa. */
export function formatarData(iso: string): string {
  const data = new Date(iso);
  if (isNaN(data.getTime())) {
    return '';
  }
  const dd = String(data.getDate()).padStart(2, '0');
  const mm = String(data.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${data.getFullYear()}`;
}
