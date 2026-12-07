package br.com.wlmoveissobmedida.configuration;

import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;

/** Liga o agendamento só quando {@code app.jobs.habilitado=true}. */
@Configuration
@EnableScheduling
@ConditionalOnProperty(name = "app.jobs.habilitado", havingValue = "true")
public class AgendamentoConfiguration {
}
