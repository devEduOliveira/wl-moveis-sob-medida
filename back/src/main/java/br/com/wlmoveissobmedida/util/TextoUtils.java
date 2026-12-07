package br.com.wlmoveissobmedida.util;

/** Utilitário de texto: puro, sem Spring. */
public final class TextoUtils {

    private TextoUtils() {
    }

    /** Tira os espaços das pontas; texto nulo vira vazio, para quem chama não precisar tratar null. */
    public static String limpar(String texto) {
        return texto == null ? "" : texto.trim();
    }
}
