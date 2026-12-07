package br.com.wlmoveissobmedida.configuration;

import br.com.wlmoveissobmedida.interceptor.LogRequisicaoInterceptor;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/** MVC: registra interceptors (e, quando precisar, CORS e conversores). */
@Configuration
public class WebConfiguration implements WebMvcConfigurer {

    @Override
    public void addInterceptors(InterceptorRegistry registro) {
        registro.addInterceptor(new LogRequisicaoInterceptor()).addPathPatterns("/api/**");
    }
}
