package br.com.wlmoveissobmedida.service;

import br.com.wlmoveissobmedida.domain.dto.TarefaRequest;
import br.com.wlmoveissobmedida.domain.dto.TarefaResponse;
import br.com.wlmoveissobmedida.domain.entity.Tarefa;
import br.com.wlmoveissobmedida.domain.enumeration.StatusTarefa;
import br.com.wlmoveissobmedida.domain.mapper.TarefaMapper;
import br.com.wlmoveissobmedida.exception.TarefaNotFoundException;
import br.com.wlmoveissobmedida.queue.NotificacaoProducer;
import br.com.wlmoveissobmedida.repository.TarefaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Clock;
import java.time.Instant;
import java.util.List;

/** Casos de uso da tarefa. O {@code Clock} vem por construtor para o teste fixar o "agora". */
@Service
@Transactional
public class TarefaService {

    private final TarefaRepository repository;
    private final NotificacaoProducer notificacao;
    private final Clock relogio;

    public TarefaService(TarefaRepository repository, NotificacaoProducer notificacao, Clock relogio) {
        this.repository = repository;
        this.notificacao = notificacao;
        this.relogio = relogio;
    }

    public TarefaResponse criar(TarefaRequest requisicao) {
        Tarefa salva = repository.save(TarefaMapper.paraEntidade(requisicao, Instant.now(relogio)));
        notificacao.tarefaCriada(salva);
        return TarefaMapper.paraResponse(salva);
    }

    @Transactional(readOnly = true)
    public TarefaResponse buscarPorId(Long id) {
        return repository.findById(id).map(TarefaMapper::paraResponse).orElseThrow(() -> new TarefaNotFoundException(id));
    }

    @Transactional(readOnly = true)
    public List<TarefaResponse> listar() {
        return repository.findAll().stream().map(TarefaMapper::paraResponse).toList();
    }

    @Transactional(readOnly = true)
    public long contarAbertas() {
        return repository.countByStatus(StatusTarefa.ABERTA);
    }
}
