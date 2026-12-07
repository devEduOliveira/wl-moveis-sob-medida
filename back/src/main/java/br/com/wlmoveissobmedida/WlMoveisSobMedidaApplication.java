package br.com.wlmoveissobmedida;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/** Ponto de entrada. Fica na raiz do pacote base para o scan achar controller, service, repository e configuration. */
@SpringBootApplication
public class WlMoveisSobMedidaApplication {

    public static void main(String[] args) {
        SpringApplication.run(WlMoveisSobMedidaApplication.class, args);
    }
}
