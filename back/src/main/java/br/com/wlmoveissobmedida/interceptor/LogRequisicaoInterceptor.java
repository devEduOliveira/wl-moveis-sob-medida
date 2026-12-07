package br.com.wlmoveissobmedida.interceptor;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.servlet.HandlerInterceptor;

/** Registra método, caminho e status de cada chamada à API. */
public class LogRequisicaoInterceptor implements HandlerInterceptor {

    private static final Logger LOG = LoggerFactory.getLogger(LogRequisicaoInterceptor.class);

    @Override
    public void afterCompletion(HttpServletRequest requisicao, HttpServletResponse resposta, Object handler, Exception erro) {
        LOG.info("{} {} -> {}", requisicao.getMethod(), requisicao.getRequestURI(), resposta.getStatus());
    }
}
