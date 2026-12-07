package br.com.wlmoveissobmedida.domain.converter;

import br.com.wlmoveissobmedida.domain.enumeration.StatusTarefa;
import jakarta.persistence.AttributeConverter;

/** Grava o status como código de uma letra ("A", "C") e lê de volta. Nulo continua nulo nos dois sentidos. */
public class StatusTarefaConverter implements AttributeConverter<StatusTarefa, String> {

    @Override
    public String convertToDatabaseColumn(StatusTarefa status) {
        return status == null ? null : status.getCodigo();
    }

    @Override
    public StatusTarefa convertToEntityAttribute(String codigo) {
        return codigo == null ? null : StatusTarefa.porCodigo(codigo);
    }
}
