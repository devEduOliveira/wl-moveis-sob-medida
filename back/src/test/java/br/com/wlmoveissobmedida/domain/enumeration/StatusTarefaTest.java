package br.com.wlmoveissobmedida.domain.enumeration;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class StatusTarefaTest {

    @Test
    void cadaStatusTemSeuCodigoDeUmaLetra() {
        assertEquals("A", StatusTarefa.ABERTA.getCodigo());
        assertEquals("C", StatusTarefa.CONCLUIDA.getCodigo());
    }

    @Test
    void acharPeloCodigo() {
        assertEquals(StatusTarefa.ABERTA, StatusTarefa.porCodigo("A"));
        assertEquals(StatusTarefa.CONCLUIDA, StatusTarefa.porCodigo("C"));
    }

    @Test
    void codigoDesconhecidoEhRecusadoComOCodigoNaMensagem() {
        IllegalArgumentException erro = assertThrows(IllegalArgumentException.class, () -> StatusTarefa.porCodigo("X"));

        assertEquals("Código de status inválido: X", erro.getMessage());
    }
}
