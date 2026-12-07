package br.com.wlmoveissobmedida.service;

import br.com.wlmoveissobmedida.domain.dto.TarefaRequest;
import br.com.wlmoveissobmedida.domain.dto.TarefaResponse;
import br.com.wlmoveissobmedida.domain.entity.Tarefa;
import br.com.wlmoveissobmedida.domain.enumeration.StatusTarefa;
import br.com.wlmoveissobmedida.exception.TarefaNotFoundException;
import br.com.wlmoveissobmedida.queue.NotificacaoProducer;
import br.com.wlmoveissobmedida.repository.TarefaRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

/** Teste unitário do caso de uso: o repository e o produtor são dublês (sem Spring, sem banco). */
@ExtendWith(MockitoExtension.class)
class TarefaServiceTest {

    private static final Instant AGORA = Instant.parse("2026-01-01T12:00:00Z");

    @Mock
    private TarefaRepository repository;
    @Mock
    private NotificacaoProducer notificacao;

    private TarefaService service() {
        return new TarefaService(repository, notificacao, Clock.fixed(AGORA, ZoneOffset.UTC));
    }

    @Test
    void criaSalvaComOInstanteDoRelogioENotifica() {
        when(repository.save(any(Tarefa.class))).thenAnswer(chamada -> chamada.getArgument(0));

        TarefaResponse resposta = service().criar(new TarefaRequest("Primeira"));

        assertEquals(new TarefaResponse(null, "Primeira", "ABERTA", AGORA), resposta);
        verify(notificacao).tarefaCriada(any(Tarefa.class));
    }

    @Test
    void buscaPorIdDevolveATarefa() {
        when(repository.findById(5L)).thenReturn(Optional.of(Tarefa.nova("Achar", AGORA)));

        assertEquals("Achar", service().buscarPorId(5L).titulo());
    }

    @Test
    void idInexistenteLancaNaoEncontradoComOId() {
        when(repository.findById(99L)).thenReturn(Optional.empty());

        TarefaNotFoundException erro = assertThrows(TarefaNotFoundException.class, () -> service().buscarPorId(99L));

        assertEquals("Tarefa não encontrado(a): 99", erro.getMessage());
    }

    @Test
    void listaDevolveTodasNaOrdemDoRepository() {
        when(repository.findAll()).thenReturn(List.of(Tarefa.nova("Uma", AGORA), Tarefa.nova("Duas", AGORA)));

        assertEquals(List.of("Uma", "Duas"), service().listar().stream().map(TarefaResponse::titulo).toList());
    }

    @Test
    void contaAsAbertasPeloStatus() {
        when(repository.countByStatus(StatusTarefa.ABERTA)).thenReturn(3L);

        assertEquals(3L, service().contarAbertas());
    }
}
