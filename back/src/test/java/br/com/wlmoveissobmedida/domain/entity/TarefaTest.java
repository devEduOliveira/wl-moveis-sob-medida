package br.com.wlmoveissobmedida.domain.entity;

import br.com.wlmoveissobmedida.domain.enumeration.StatusTarefa;
import br.com.wlmoveissobmedida.exception.RegraDeNegocioException;
import org.junit.jupiter.api.Test;

import java.time.Instant;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;

/** Teste unitário da entidade: Java puro, sem Spring nem banco. */
class TarefaTest {

    private static final Instant AGORA = Instant.parse("2026-01-01T00:00:00Z");

    @Test
    void tarefaNovaNasceAbertaSemIdEComTituloLimpo() {
        Tarefa tarefa = Tarefa.nova("  Escrever o teste  ", AGORA);

        assertEquals(StatusTarefa.ABERTA, tarefa.getStatus());
        assertEquals("Escrever o teste", tarefa.getTitulo());
        assertEquals(AGORA, tarefa.getCriadaEm());
        assertNull(tarefa.getId());
    }

    @Test
    void tituloEmBrancoEhRecusado() {
        assertThrows(RegraDeNegocioException.class, () -> Tarefa.nova(" ", AGORA));
    }

    @Test
    void concluirMudaOStatus() {
        Tarefa tarefa = Tarefa.nova("Fechar", AGORA);

        tarefa.concluir();

        assertEquals(StatusTarefa.CONCLUIDA, tarefa.getStatus());
    }

    @Test
    void naoConcluiDuasVezes() {
        Tarefa tarefa = Tarefa.nova("Fechar", AGORA);
        tarefa.concluir();

        RegraDeNegocioException erro = assertThrows(RegraDeNegocioException.class, tarefa::concluir);

        assertEquals("A tarefa já está concluída", erro.getMessage());
    }
}
