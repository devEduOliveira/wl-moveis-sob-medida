package br.com.wlmoveissobmedida.domain.vo;

import br.com.wlmoveissobmedida.constant.MensagemConstants;
import br.com.wlmoveissobmedida.exception.RegraDeNegocioException;
import br.com.wlmoveissobmedida.util.TextoUtils;

/** Título de uma tarefa: sem espaços nas pontas, não vazio, até 120 caracteres. */
public record Titulo(String valor) {

    public static final int TAMANHO_MAXIMO = 120;

    public Titulo {
        valor = TextoUtils.limpar(valor);
        if (valor.isEmpty()) {
            throw new RegraDeNegocioException(MensagemConstants.TITULO_OBRIGATORIO);
        }
        if (valor.length() > TAMANHO_MAXIMO) {
            throw new RegraDeNegocioException(MensagemConstants.TITULO_MUITO_LONGO);
        }
    }
}
