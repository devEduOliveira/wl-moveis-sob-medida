package br.com.wlmoveissobmedida.util;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class TextoUtilsTest {

    @Test
    void tiraOsEspacosDasPontas() {
        assertEquals("abc def", TextoUtils.limpar("  abc def \t"));
    }

    @Test
    void nuloViraVazio() {
        assertEquals("", TextoUtils.limpar(null));
    }
}
