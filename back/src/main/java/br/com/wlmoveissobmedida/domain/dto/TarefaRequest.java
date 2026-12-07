package br.com.wlmoveissobmedida.domain.dto;

import br.com.wlmoveissobmedida.constant.MensagemConstants;
import br.com.wlmoveissobmedida.domain.validator.TituloSemQuebraDeLinha;
import br.com.wlmoveissobmedida.domain.vo.Titulo;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/** Entrada da API: valida o formato; a regra de negócio é da entidade. */
public record TarefaRequest(
        @NotBlank(message = MensagemConstants.TITULO_OBRIGATORIO)
        @Size(max = Titulo.TAMANHO_MAXIMO, message = MensagemConstants.TITULO_MUITO_LONGO)
        @TituloSemQuebraDeLinha
        String titulo) {
}
