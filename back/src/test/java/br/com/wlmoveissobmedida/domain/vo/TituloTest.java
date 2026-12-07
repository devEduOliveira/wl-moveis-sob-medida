package br.com.wlmoveissobmedida.domain.vo;

import br.com.wlmoveissobmedida.exception.RegraDeNegocioException;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class TituloTest {

    @Test
    void guardaOTituloSemEspacosNasPontas() {
        assertEquals("Escrever o teste", new Titulo("  Escrever o teste  ").valor());
    }

    @Test
    void aceitaExatamenteOTamanhoMaximo() {
        String limite = "a".repeat(Titulo.TAMANHO_MAXIMO);

        assertEquals(limite, new Titulo(limite).valor());
    }

    @Test
    void recusaUmCaractereAcimaDoMaximo() {
        RegraDeNegocioException erro = assertThrows(RegraDeNegocioException.class, () -> new Titulo("a".repeat(Titulo.TAMANHO_MAXIMO + 1)));

        assertEquals("O título deve ter no máximo 120 caracteres", erro.getMessage());
    }

    @Test
    void recusaTituloEmBrancoOuNulo() {
        assertEquals("O título é obrigatório", assertThrows(RegraDeNegocioException.class, () -> new Titulo("   ")).getMessage());
        assertEquals("O título é obrigatório", assertThrows(RegraDeNegocioException.class, () -> new Titulo(null)).getMessage());
    }
}
