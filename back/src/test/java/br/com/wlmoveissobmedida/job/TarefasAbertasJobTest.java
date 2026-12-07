package br.com.wlmoveissobmedida.job;

import br.com.wlmoveissobmedida.service.TarefaService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
class TarefasAbertasJobTest {

    @Mock
    private TarefaService service;

    @Test
    void executarConsultaQuantasTarefasEstaoAbertas() {
        new TarefasAbertasJob(service).executar();

        verify(service).contarAbertas();
    }
}
