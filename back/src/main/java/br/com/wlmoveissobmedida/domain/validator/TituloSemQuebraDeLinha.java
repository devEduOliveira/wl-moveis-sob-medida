package br.com.wlmoveissobmedida.domain.validator;

import br.com.wlmoveissobmedida.constant.MensagemConstants;
import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/** O texto anotado não pode ter quebra de linha. Texto nulo é válido (use {@code @NotBlank} junto para exigir). */
@Documented
@Constraint(validatedBy = TituloSemQuebraDeLinhaValidator.class)
@Target({ElementType.FIELD, ElementType.PARAMETER, ElementType.RECORD_COMPONENT})
@Retention(RetentionPolicy.RUNTIME)
public @interface TituloSemQuebraDeLinha {

    String message() default MensagemConstants.TITULO_COM_QUEBRA_DE_LINHA;

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}
