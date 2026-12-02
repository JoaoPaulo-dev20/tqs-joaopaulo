
const { test } = require("node:test");
const assert = require("node:assert/strict");

const { precoIngresso } = require("../src/ingresso.js");

// R1 - Preço da inteira
test("deve cobrar R$ 30,00 de um adulto não estudante no sábado", () => {
  assert.equal(precoIngresso(30, "sab", false), 30);
});

// R2 - Crianças com até 2 anos não pagam
test("deve conceder entrada gratuita para crianças de 0 anos", () => {
  assert.equal(precoIngresso(0, "sab", false), 0);
});

test("deve conceder entrada gratuita para crianças de 1 ano", () => {
  assert.equal(precoIngresso(1, "seg", false), 0);
});

test("deve conceder entrada gratuita para crianças de exatamente 2 anos", () => {
  assert.equal(precoIngresso(2, "dom", false), 0);
});

// R3 - Meia-entrada para estudantes
test("deve cobrar meia-entrada de estudante", () => {
  assert.equal(precoIngresso(25, "sab", true), 15);
});

// R3 - Meia-entrada para pessoas com 60 anos ou mais
test("deve cobrar meia-entrada de pessoa com exatamente 60 anos", () => {
  assert.equal(precoIngresso(60, "sab", false), 15);
});

test("deve cobrar meia-entrada de pessoa com mais de 60 anos", () => {
  assert.equal(precoIngresso(61, "sab", false), 15);
});

test("deve cobrar meia-entrada de pessoa com 120 anos", () => {
  assert.equal(precoIngresso(120, "sab", false), 15);
});

// R4 - Meia-entrada não acumulativa
test("estudante com 60 anos deve pagar apenas uma meia-entrada", () => {
  assert.equal(precoIngresso(60, "sab", true), 15);
});

test("estudante com mais de 60 anos deve pagar apenas uma meia-entrada", () => {
  assert.equal(precoIngresso(75, "sex", true), 15);
});

// R5 - Desconto de 20% às terças-feiras
test("adulto não estudante deve receber 20% de desconto na terça-feira", () => {
  assert.equal(precoIngresso(30, "ter", false), 24);
});

test("estudante deve receber desconto de terça após a meia-entrada", () => {
  assert.equal(precoIngresso(25, "ter", true), 12);
});

test("idoso deve receber desconto de terça após a meia-entrada", () => {
  assert.equal(precoIngresso(65, "ter", false), 12);
});

test("estudante idoso deve receber apenas uma meia-entrada e o desconto de terça", () => {
  assert.equal(precoIngresso(65, "ter", true), 12);
});

test("criança de até 2 anos não deve pagar mesmo na terça-feira", () => {
  assert.equal(precoIngresso(2, "ter", false), 0);
});

// R6 - Validação da idade
test("deve lançar erro para idade negativa", () => {
  assert.throws(() => precoIngresso(-1, "sab", false), Error);
});

test("deve lançar erro para idade maior que 120", () => {
  assert.throws(() => precoIngresso(121, "sab", false), Error);
});

test("deve lançar erro para idade decimal", () => {
  assert.throws(() => precoIngresso(18.5, "sab", false), Error);
});

test("deve lançar erro para idade NaN", () => {
  assert.throws(() => precoIngresso(NaN, "sab", false), Error);
});

test("deve lançar erro para idade infinita", () => {
  assert.throws(() => precoIngresso(Infinity, "sab", false), Error);
});

// R6 - Validação dos dias da semana
test("deve aceitar todos os sete dias válidos da especificação", () => {
  const dias = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];

  for (const dia of dias) {
    assert.doesNotThrow(() => precoIngresso(30, dia, false));
  }
});

test("deve lançar erro para dia da semana inválido", () => {
  assert.throws(() => precoIngresso(30, "segunda", false), Error);
});

test("deve lançar erro para dia da semana vazio", () => {
  assert.throws(() => precoIngresso(30, "", false), Error);
});

test("deve lançar erro para dia da semana com letras maiúsculas", () => {
  assert.throws(() => precoIngresso(30, "SAB", false), Error);
});

// Verificação de que a promoção não prevista na especificação
// não altera o preço normal de adolescentes às quartas-feiras.
test("adolescente de 13 anos não deve receber promoção não especificada", () => {
  assert.equal(precoIngresso(13, "qua", false), 30);
});

test("adolescente de 17 anos não deve receber promoção não especificada", () => {
  assert.equal(precoIngresso(17, "qua", false), 30);
});

test("adolescente estudante de 15 anos deve pagar meia-entrada na quarta-feira", () => {
  assert.equal(precoIngresso(15, "qua", true), 15);
});

// Verificação dos limites da promoção não especificada
test("pessoa de 12 anos deve pagar inteira na quarta-feira", () => {
  assert.equal(precoIngresso(12, "qua", false), 30);
});

test("pessoa de 18 anos deve pagar inteira na quarta-feira", () => {
  assert.equal(precoIngresso(18, "qua", false), 30);
});
