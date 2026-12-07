package br.com.wlmoveissobmedida.domain.converter;

import br.com.wlmoveissobmedida.domain.enumeration.StatusTarefa;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

class StatusTarefaConverterTest {

    private final StatusTarefaConverter conversor = new StatusTarefaConverter();

    @Test
    void gravaOCodigoNoBanco() {
        assertEquals("A", conversor.convertToDatabaseColumn(StatusTarefa.ABERTA));
        assertEquals("C", conversor.convertToDatabaseColumn(StatusTarefa.CONCLUIDA));
    }

    @Test
    void leOCodigoDoBanco() {
        assertEquals(StatusTarefa.ABERTA, conversor.convertToEntityAttribute("A"));
        assertEquals(StatusTarefa.CONCLUIDA, conversor.convertToEntityAttribute("C"));
    }

    @Test
    void nuloContinuaNuloNosDoisSentidos() {
        assertNull(conversor.convertToDatabaseColumn(null));
        assertNull(conversor.convertToEntityAttribute(null));
    }
}
