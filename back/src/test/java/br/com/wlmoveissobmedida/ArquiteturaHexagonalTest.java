package br.com.wlmoveissobmedida;

import com.tngtech.archunit.core.importer.ImportOption;
import com.tngtech.archunit.junit.AnalyzeClasses;
import com.tngtech.archunit.junit.ArchTest;
import com.tngtech.archunit.lang.ArchRule;

import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses;

/**
 * Guarda da arquitetura. As dependências apontam para dentro: controller/job/queue -> service -> repository -> domain.
 * Quebrou? Alguma pasta importou o que não devia: mova o código, não a regra.
 */
@AnalyzeClasses(packages = "br.com.wlmoveissobmedida", importOptions = ImportOption.DoNotIncludeTests.class)
class ArquiteturaHexagonalTest {

    private static final String BASE = "br.com.wlmoveissobmedida";

    @ArchTest
    static final ArchRule dominioNaoConheceAsCamadasDeFora = noClasses().that().resideInAPackage(BASE + ".domain..")
            .should().dependOnClassesThat().resideInAnyPackage(BASE + ".controller..", BASE + ".service..", BASE + ".repository..",
                    BASE + ".queue..", BASE + ".job..", BASE + ".interceptor..", BASE + ".configuration..", "org.springframework..");

    @ArchTest
    static final ArchRule excecaoDeNegocioNaoConheceHttp = noClasses().that().resideInAPackage(BASE + ".exception..")
            .and().resideOutsideOfPackage(BASE + ".exception.handler..")
            .should().dependOnClassesThat().resideInAnyPackage("org.springframework..", "jakarta.servlet..");

    @ArchTest
    static final ArchRule controllerSoFalaComService = noClasses().that().resideInAPackage(BASE + ".controller..")
            .should().dependOnClassesThat().resideInAnyPackage(BASE + ".repository..", BASE + ".domain.entity..", BASE + ".queue..", BASE + ".job..");

    @ArchTest
    static final ArchRule soOServiceUsaORepository = noClasses().that().resideInAnyPackage(BASE + ".controller..", BASE + ".domain..",
                    BASE + ".queue..", BASE + ".job..", BASE + ".interceptor..", BASE + ".exception..")
            .should().dependOnClassesThat().resideInAPackage(BASE + ".repository..");

    @ArchTest
    static final ArchRule serviceNaoConheceAEntrada = noClasses().that().resideInAPackage(BASE + ".service..")
            .should().dependOnClassesThat().resideInAnyPackage(BASE + ".controller..", BASE + ".job..", BASE + ".interceptor..",
                    "org.springframework.web..", "jakarta.servlet..");
}
