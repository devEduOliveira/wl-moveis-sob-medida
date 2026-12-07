package br.com.wlmoveissobmedida.domain.validator;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class TituloSemQuebraDeLinhaValidator implements ConstraintValidator<TituloSemQuebraDeLinha, String> {

    @Override
    public boolean isValid(String valor, ConstraintValidatorContext contexto) {
        return valor == null || (valor.indexOf('\n') < 0 && valor.indexOf('\r') < 0);
    }
}
