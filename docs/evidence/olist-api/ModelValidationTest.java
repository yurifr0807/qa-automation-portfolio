package com.olist.api.model;

import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Reproducible, isolated evidence for the model-validation experiment.
 * Copy this file into src/test/java/com/olist/api/model/ in a validation copy.
 */
class ModelValidationTest {

    private static Validator validator;

    @BeforeAll
    static void setUpValidator() {
        validator = Validation.buildDefaultValidatorFactory().getValidator();
    }

    @AfterAll
    static void closeValidator() {
        validator = null;
    }

    @Test
    void validatesSyntheticCliente() {
        Cliente cliente = new Cliente(
                "Cliente Sintetico",
                "cliente@example.test",
                "Salvador",
                "BA");

        assertThat(validator.validate(cliente)).isEmpty();
    }

    @Test
    void rejectsInvalidCliente() {
        Cliente cliente = new Cliente("", "invalido", "", "B");

        assertThat(validator.validate(cliente)).isNotEmpty();
    }

    @Test
    void validatesSyntheticProduto() {
        Produto produto = new Produto(
                "Produto Sintetico",
                "Categoria sintetica",
                new BigDecimal("49.90"),
                "Descricao de teste");

        assertThat(validator.validate(produto)).isEmpty();
    }

    @Test
    void rejectsInvalidProduto() {
        Produto produto = new Produto("", "", BigDecimal.ZERO, null);

        assertThat(validator.validate(produto)).isNotEmpty();
    }

    @Test
    void validatesSyntheticPedido() {
        Pedido pedido = new Pedido(
                "cliente-sintetico",
                "produto-sintetico",
                Pedido.Status.PENDENTE,
                LocalDate.of(2026, 12, 30),
                new BigDecimal("49.90"));

        assertThat(validator.validate(pedido)).isEmpty();
    }

    @Test
    void rejectsInvalidPedido() {
        Pedido pedido = new Pedido(
                "",
                "",
                null,
                null,
                BigDecimal.ZERO);

        assertThat(validator.validate(pedido)).isNotEmpty();
    }
}
