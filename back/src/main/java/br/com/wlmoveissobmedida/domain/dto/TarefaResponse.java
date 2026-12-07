package br.com.wlmoveissobmedida.domain.dto;

import java.time.Instant;

/** Saída da API: o contrato público. O status vai pelo nome da enum, não pelo código do banco. */
public record TarefaResponse(Long id, String titulo, String status, Instant criadaEm) {
}
