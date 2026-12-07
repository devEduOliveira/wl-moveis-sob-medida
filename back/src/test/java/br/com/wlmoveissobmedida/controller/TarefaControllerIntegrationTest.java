package br.com.wlmoveissobmedida.controller;

import com.jayway.jsonpath.JsonPath;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/** Teste de integração: sobe o contexto inteiro (controller -> service -> repository -> H2) e chama a API de verdade. */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class TarefaControllerIntegrationTest {

    @Autowired
    private MockMvc mvc;

    @Test
    void criaEListaATarefa() throws Exception {
        mvc.perform(post("/api/tarefas").contentType(MediaType.APPLICATION_JSON).content("{\"titulo\":\"Primeira tarefa\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("ABERTA"));

        mvc.perform(get("/api/tarefas"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].titulo", hasItem("Primeira tarefa")));
    }

    @Test
    void criaEDepoisBuscaPorIdComTodosOsCampos() throws Exception {
        String corpo = mvc.perform(post("/api/tarefas").contentType(MediaType.APPLICATION_JSON).content("{\"titulo\":\"  Buscar por id  \"}"))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        int id = JsonPath.read(corpo, "$.id");

        mvc.perform(get("/api/tarefas/" + id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(id))
                .andExpect(jsonPath("$.titulo").value("Buscar por id"))
                .andExpect(jsonPath("$.status").value("ABERTA"))
                .andExpect(jsonPath("$.criadaEm").isNotEmpty());
    }

    @Test
    void tituloVazioDevolveProblemDetailComErros() throws Exception {
        mvc.perform(post("/api/tarefas").contentType(MediaType.APPLICATION_JSON).content("{\"titulo\":\"\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.detail").value("Requisição inválida"))
                .andExpect(jsonPath("$.erros[0]").value("titulo: O título é obrigatório"));
    }

    @Test
    void tituloComQuebraDeLinhaEhRecusado() throws Exception {
        mvc.perform(post("/api/tarefas").contentType(MediaType.APPLICATION_JSON).content("{\"titulo\":\"linha 1\\nlinha 2\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.erros[0]").value("titulo: O título não pode ter quebra de linha"));
    }

    @Test
    void idInexistenteDevolve404() throws Exception {
        mvc.perform(get("/api/tarefas/9999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.detail").value("Tarefa não encontrado(a): 9999"));
    }
}
