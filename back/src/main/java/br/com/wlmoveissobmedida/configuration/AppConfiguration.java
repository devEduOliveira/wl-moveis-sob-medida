package br.com.wlmoveissobmedida.configuration;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.Clock;

@Configuration
public class AppConfiguration {

    /** Relógio injetável: o código pede "agora" a ele, e o teste o fixa. */
    @Bean
    Clock relogio() {
        return Clock.systemUTC();
    }
}
