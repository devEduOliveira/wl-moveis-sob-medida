package br.com.wlmoveissobmedida.repository;

import br.com.wlmoveissobmedida.domain.entity.Tarefa;
import br.com.wlmoveissobmedida.domain.enumeration.StatusTarefa;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TarefaRepository extends JpaRepository<Tarefa, Long> {

    long countByStatus(StatusTarefa status);
}
