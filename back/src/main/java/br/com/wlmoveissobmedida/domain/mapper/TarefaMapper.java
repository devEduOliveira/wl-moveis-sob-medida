package br.com.wlmoveissobmedida.domain.mapper;

import br.com.wlmoveissobmedida.domain.dto.TarefaRequest;
import br.com.wlmoveissobmedida.domain.dto.TarefaResponse;
import br.com.wlmoveissobmedida.domain.entity.Tarefa;

import java.time.Instant;

public final class TarefaMapper {

    private TarefaMapper() {
    }

    public static Tarefa paraEntidade(TarefaRequest requisicao, Instant agora) {
        return Tarefa.nova(requisicao.titulo(), agora);
    }

    public static TarefaResponse paraResponse(Tarefa tarefa) {
        return new TarefaResponse(tarefa.getId(), tarefa.getTitulo(), tarefa.getStatus().name(), tarefa.getCriadaEm());
    }
}
