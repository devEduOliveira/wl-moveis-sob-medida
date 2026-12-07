package br.com.wlmoveissobmedida.domain.mapper;

import br.com.wlmoveissobmedida.domain.dto.TarefaRequest;
import br.com.wlmoveissobmedida.domain.dto.TarefaResponse;
import br.com.wlmoveissobmedida.domain.entity.Tarefa;
import br.com.wlmoveissobmedida.domain.enumeration.StatusTarefa;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import java.time.Instant;

import static org.junit.jupiter.api.Assertions.assertEquals;

class TarefaMapperTest {

    private static final Instant AGORA = Instant.parse("2026-01-01T12:00:00Z");

    @Test
    void requisicaoViraTarefaAbertaComOInstanteDado() {
        Tarefa tarefa = TarefaMapper.paraEntidade(new TarefaRequest("Nova"), AGORA);

        assertEquals("Nova", tarefa.getTitulo());
        assertEquals(StatusTarefa.ABERTA, tarefa.getStatus());
        assertEquals(AGORA, tarefa.getCriadaEm());
    }

    @Test
    void tarefaViraResponseComTodosOsCampos() {
        Tarefa tarefa = Tarefa.nova("Mapear", AGORA);
        ReflectionTestUtils.setField(tarefa, "id", 7L);

        TarefaResponse resposta = TarefaMapper.paraResponse(tarefa);

        assertEquals(new TarefaResponse(7L, "Mapear", "ABERTA", AGORA), resposta);
    }
}
