package br.com.wlmoveissobmedida.domain.validator;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class TituloSemQuebraDeLinhaValidatorTest {

    private final TituloSemQuebraDeLinhaValidator validador = new TituloSemQuebraDeLinhaValidator();

    @Test
    void textoNuloEUmaLinhaSaoValidos() {
        assertTrue(validador.isValid(null, null));
        assertTrue(validador.isValid("uma linha só", null));
    }

    @Test
    void recusaQuebraDeLinhaDeQualquerSistema() {
        assertFalse(validador.isValid("a\nb", null));
        assertFalse(validador.isValid("a\rb", null));
        assertFalse(validador.isValid("a\r\nb", null));
    }

    @Test
    void recusaQuebraDeLinhaNoComecoDoTexto() {
        assertFalse(validador.isValid("\nabc", null));
        assertFalse(validador.isValid("\rabc", null));
    }
}
