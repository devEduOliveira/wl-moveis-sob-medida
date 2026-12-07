package br.com.wlmoveissobmedida.constant;

/** Mensagens de erro e de validação num lugar só: o texto não se repete entre a regra, o DTO e o handler. */
public final class MensagemConstants {

    public static final String TITULO_OBRIGATORIO = "O título é obrigatório";
    public static final String TITULO_MUITO_LONGO = "O título deve ter no máximo 120 caracteres";
    public static final String TITULO_COM_QUEBRA_DE_LINHA = "O título não pode ter quebra de linha";
    public static final String TAREFA_JA_CONCLUIDA = "A tarefa já está concluída";
    public static final String REQUISICAO_INVALIDA = "Requisição inválida";
    public static final String ERRO_INTERNO = "Erro interno";

    private MensagemConstants() {
    }
}
