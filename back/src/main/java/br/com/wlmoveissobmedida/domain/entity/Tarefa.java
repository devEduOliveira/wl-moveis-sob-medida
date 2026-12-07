package br.com.wlmoveissobmedida.domain.entity;

import br.com.wlmoveissobmedida.constant.MensagemConstants;
import br.com.wlmoveissobmedida.domain.converter.StatusTarefaConverter;
import br.com.wlmoveissobmedida.domain.enumeration.StatusTarefa;
import br.com.wlmoveissobmedida.domain.vo.Titulo;
import br.com.wlmoveissobmedida.exception.RegraDeNegocioException;
import jakarta.persistence.Column;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;

/** Entidade inicial: a tarefa, com a regra "nasce aberta e só conclui uma vez". */
@Entity
@Table(name = "tarefa")
public class Tarefa {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = Titulo.TAMANHO_MAXIMO)
    private String titulo;

    @Convert(converter = StatusTarefaConverter.class)
    @Column(nullable = false, length = 1)
    private StatusTarefa status;

    @Column(name = "criada_em", nullable = false)
    private Instant criadaEm;

    protected Tarefa() {
        // exigido pelo JPA
    }

    private Tarefa(String titulo, StatusTarefa status, Instant criadaEm) {
        this.titulo = titulo;
        this.status = status;
        this.criadaEm = criadaEm;
    }

    /** Fábrica da regra "toda tarefa nasce aberta"; o título passa pela validação do objeto de valor. */
    public static Tarefa nova(String titulo, Instant agora) {
        return new Tarefa(new Titulo(titulo).valor(), StatusTarefa.ABERTA, agora);
    }

    public void concluir() {
        if (status == StatusTarefa.CONCLUIDA) {
            throw new RegraDeNegocioException(MensagemConstants.TAREFA_JA_CONCLUIDA);
        }
        this.status = StatusTarefa.CONCLUIDA;
    }

    public Long getId() { return id; }
    public String getTitulo() { return titulo; }
    public StatusTarefa getStatus() { return status; }
    public Instant getCriadaEm() { return criadaEm; }
}
