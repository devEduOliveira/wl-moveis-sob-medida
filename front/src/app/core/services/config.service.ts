import { Injectable } from '@angular/core';

import { environment } from '@env/environment';
import { SITE_CONFIG } from '../config/site.config';

/** Único ponto que lê o `environment`: o resto do código pergunta a este serviço (facilita trocar valores em teste). */
@Injectable({ providedIn: 'root' })
export class ConfigService {
  readonly apiUrl: string = environment.apiUrl;
  /** Endpoint externo do formulário de orçamento; vazio quando ainda não foi configurado (o envio é simulado). */
  readonly orcamentoEndpoint: string = environment.orcamentoEndpoint;
  readonly site = SITE_CONFIG;
  readonly autenticacaoObrigatoria: boolean = environment.autenticacaoObrigatoria;
}
