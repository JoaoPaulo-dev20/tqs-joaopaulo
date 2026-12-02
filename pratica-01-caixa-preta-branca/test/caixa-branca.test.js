
const { test } = require("node:test");
const assert = require("node:assert/strict");

const { precoIngresso } = require("../src/ingresso.js");

// Validação do dia da semana
test("deve lançar erro para dia da semana inválido", () => {
  assert.throws(
    () => precoIngresso(25, "segunda", false),
    { message: "Dia da semana inválido" }
  );
});

test("deve lançar erro para dia da semana vazio", () => {
  assert.throws(
    () => precoIngresso(25, "", false),
    { message: "Dia da semana inválido" }
  );
});

test("deve lançar erro para dia da semana undefined", () => {
  assert.throws(
    () => precoIngresso(25, undefined, false),
    { message: "Dia da semana inválido" }
  );
});

test("deve aceitar a abreviação ter", () => {
  assert.equal(precoIngresso(25, "ter", false), 30);
});

// Todos os dias válidos
test("deve aceitar todos os dias da semana", () => {
  const dias = ["dom", "seg", "terca", "qua", "qui", "sex", "sab"];

  for (const dia of dias) {
    assert.equal(precoIngresso(25, dia, false), 30);
  }
});

// Idade menor que 2 anos
test("deve retornar zero para idade menor que 2", () => {
  assert.equal(precoIngresso(0, "seg", false), 0);
  assert.equal(precoIngresso(1, "seg", false), 0);
});

test("deve retornar zero para idade menor que 2 mesmo com estudante", () => {
  assert.equal(precoIngresso(1, "seg", true), 0);
});

test("deve retornar zero para idade menor que 2 mesmo na terça-feira", () => {
  assert.equal(precoIngresso(1, "terca", false), 0);
});

// Idade igual a 2
test("deve cobrar preço integral para idade igual a 2", () => {
  assert.equal(precoIngresso(2, "seg", false), 30);
});

// Promoção adolescente de quarta-feira
test("deve aplicar promoção para adolescente de 13 anos na quarta-feira", () => {
  assert.equal(precoIngresso(13, "qua", false), 10);
});

test("deve aplicar promoção para adolescente de 17 anos na quarta-feira", () => {
  assert.equal(precoIngresso(17, "qua", false), 10);
});

test("deve aplicar promoção para idade intermediária na quarta-feira", () => {
  assert.equal(precoIngresso(15, "qua", false), 10);
});

test("não deve aplicar promoção para idade abaixo de 13 na quarta-feira", () => {
  assert.equal(precoIngresso(12, "qua", false), 30);
});

test("não deve aplicar promoção para idade acima de 17 na quarta-feira", () => {
  assert.equal(precoIngresso(18, "qua", false), 30);
});

test("não deve aplicar promoção para adolescente em outro dia", () => {
  assert.equal(precoIngresso(15, "seg", false), 30);
});

test("deve aplicar promoção mesmo para adolescente estudante na quarta-feira", () => {
  assert.equal(precoIngresso(15, "qua", true), 10);
});

// Preço integral
test("deve cobrar preço integral para adulto não estudante", () => {
  assert.equal(precoIngresso(30, "seg", false), 30);
});

// Desconto para estudante
test("deve aplicar 50% de desconto para estudante", () => {
  assert.equal(precoIngresso(30, "seg", true), 15);
});

test("não deve aplicar desconto para não estudante", () => {
  assert.equal(precoIngresso(30, "seg", false), 30);
});

// Desconto para idosos
test("deve aplicar 50% de desconto para pessoa acima de 60 anos", () => {
  assert.equal(precoIngresso(61, "seg", false), 15);
});

test("não deve aplicar desconto para pessoa com exatamente 60 anos", () => {
  assert.equal(precoIngresso(60, "seg", false), 30);
});

test("deve aplicar os dois descontos para estudante acima de 60 anos", () => {
  assert.equal(precoIngresso(61, "seg", true), 7.5);
});

// Desconto de terça-feira
test("deve aplicar 20% de desconto na terça-feira", () => {
  assert.equal(precoIngresso(30, "terca", false), 24);
});

test("deve aplicar desconto de terça-feira para estudante", () => {
  assert.equal(precoIngresso(30, "terca", true), 12);
});

test("deve aplicar desconto de terça-feira para idoso", () => {
  assert.equal(precoIngresso(61, "terca", false), 12);
});

test("deve aplicar todos os descontos simultaneamente", () => {
  assert.equal(precoIngresso(61, "terca", true), 6);
});

test("não deve aplicar desconto de terça-feira para a abreviação ter", () => {
  assert.equal(precoIngresso(30, "ter", false), 30);
});

// Arredondamento
test("deve arredondar o preço para duas casas decimais", () => {
  assert.equal(precoIngresso(61, "terca", true), 6);
});

test("deve manter duas casas decimais quando necessário", () => {
  assert.equal(precoIngresso(61, "seg", true), 7.5);
});

// Combinações adicionais
test("deve calcular corretamente ingresso de criança estudante", () => {
  assert.equal(precoIngresso(2, "seg", true), 15);
});

test("deve calcular corretamente ingresso de idoso estudante na quarta-feira", () => {
  assert.equal(precoIngresso(65, "qua", true), 7.5);
});
