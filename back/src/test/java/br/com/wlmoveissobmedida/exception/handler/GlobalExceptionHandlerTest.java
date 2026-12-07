package br.com.wlmoveissobmedida.exception.handler;

import br.com.wlmoveissobmedida.exception.RegraDeNegocioException;
import br.com.wlmoveissobmedida.exception.TarefaNotFoundException;
import org.junit.jupiter.api.Test;
import org.springframework.http.ProblemDetail;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;

/**
 * Teste unitário do handler global: cada exceção vira o status certo, em formato ProblemDetail. Chamar o handler direto cobre os ramos que a API inicial não alcança
 * (422 e 500) e prende o contrato: a mensagem de erro interno nunca vaza. O 400 é coberto no teste de integração do controller.
 */
class GlobalExceptionHandlerTest {

    private final GlobalExceptionHandler handler = new GlobalExceptionHandler();

    @Test
    void regraDeNegocioViraUnprocessableEntityComAMensagemDaRegra() {
        ProblemDetail problema = handler.regraDeNegocio(new RegraDeNegocioException("A tarefa já está concluída"));

        assertNotNull(problema);
        assertEquals(422, problema.getStatus());
        assertEquals("A tarefa já está concluída", problema.getDetail());
    }

    @Test
    void recursoNaoEncontradoViraNotFoundComOIdNaMensagem() {
        ProblemDetail problema = handler.naoEncontrado(new TarefaNotFoundException(42L));

        assertNotNull(problema);
        assertEquals(404, problema.getStatus());
        assertEquals("Tarefa não encontrado(a): 42", problema.getDetail());
    }

    @Test
    void erroInesperadoViraErroInternoSemVazarAMensagemOriginal() {
        ProblemDetail problema = handler.inesperado(new IllegalStateException("senha=123 no banco x"));

        assertNotNull(problema);
        assertEquals(500, problema.getStatus());
        assertEquals("Erro interno", problema.getDetail());
        assertFalse(problema.getDetail().contains("senha"));
    }
}
