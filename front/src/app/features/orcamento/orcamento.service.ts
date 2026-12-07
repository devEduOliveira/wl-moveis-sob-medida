import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

import { ApiService } from '@core/api/api.service';
import { ConfigService } from '@core/services/config.service';
import { DadosOrcamento, RespostaOrcamento } from './orcamento.models';

/** Atraso do envio simulado, para a tela mostrar o estado "enviando". */
export const ATRASO_SIMULADO_MS = 800;

/**
 * Envia o pedido de orçamento ao endpoint do Formspree/Web3Forms (`environment.orcamentoEndpoint`), em multipart com as fotos.
 * Sem endpoint configurado o envio é SIMULADO: nada sai do navegador e a resposta traz `simulado: true`.
 */
@Injectable({ providedIn: 'root' })
export class OrcamentoService {
  constructor(private readonly api: ApiService, private readonly config: ConfigService) {}

  get simulado(): boolean {
    return !this.config.orcamentoEndpoint;
  }

  enviar(dados: DadosOrcamento, fotos: File[]): Observable<RespostaOrcamento> {
    const endpoint = this.config.orcamentoEndpoint;
    if (!endpoint) {
      return of({ protocolo: protocolo(), simulado: true }).pipe(delay(ATRASO_SIMULADO_MS));
    }
    return this.api
      .postUrl<unknown>(endpoint, formData(dados, fotos), { Accept: 'application/json' })
      .pipe(map(() => ({ protocolo: protocolo(), simulado: false })));
  }
}

export function formData(dados: DadosOrcamento, fotos: File[]): FormData {
  const f = new FormData();
  f.append('nome', dados.nome.trim());
  f.append('telefone', dados.telefone.trim());
  f.append('email', dados.email.trim());
  f.append('ambiente', dados.ambiente);
  f.append('medidas', dados.medidas.trim());
  f.append('descricao', dados.descricao.trim());
  fotos.forEach((foto) => f.append('fotos', foto, foto.name));
  return f;
}

function protocolo(): string {
  return 'WL-' + Date.now().toString(36).toUpperCase();
}
