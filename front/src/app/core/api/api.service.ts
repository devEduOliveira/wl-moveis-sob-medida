import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ConfigService } from '../services/config.service';

/** Cliente HTTP base: monta a URL a partir do ambiente. Os serviços das features estendem ou usam esta classe, nunca o HttpClient com URL fixa. */
@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient, private config: ConfigService) {}

  get<T>(caminho: string, params?: HttpParams): Observable<T> {
    return this.http.get<T>(this.url(caminho), { params });
  }

  post<T>(caminho: string, corpo: unknown): Observable<T> {
    return this.http.post<T>(this.url(caminho), corpo);
  }

  /** POST para uma URL absoluta fora da API (ex.: o endpoint do Formspree), com cabeçalhos opcionais. */
  postUrl<T>(url: string, corpo: unknown, headers?: Record<string, string>): Observable<T> {
    return this.http.post<T>(url, corpo, { headers });
  }

  private url(caminho: string): string {
    return `${this.config.apiUrl}/${caminho.replace(/^\//, '')}`;
  }
}
