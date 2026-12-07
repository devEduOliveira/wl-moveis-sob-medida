package br.com.wlmoveissobmedida.domain.enumeration;

/** Situação da tarefa. O código de uma letra é o que vai para o banco (ver {@code StatusTarefaConverter}). */
public enum StatusTarefa {
    ABERTA("A"),
    CONCLUIDA("C");

    private final String codigo;

    StatusTarefa(String codigo) {
        this.codigo = codigo;
    }

    public String getCodigo() {
        return codigo;
    }

    public static StatusTarefa porCodigo(String codigo) {
        for (StatusTarefa status : values()) {
            if (status.codigo.equals(codigo)) {
                return status;
            }
        }
        throw new IllegalArgumentException("Código de status inválido: " + codigo);
    }
}
