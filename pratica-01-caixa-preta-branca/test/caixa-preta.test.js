
const { test } = require("node:test");
const assert = require("node:assert/strict");

const { precoIngresso } = require("../src/ingresso.js");

// R1 - Preço da inteira
test("R1 - Adulto paga inteira de R$ 30,00", () => {
  assert.equal(precoIngresso(30, "sab", false), 30);
});

// R2 - Crianças até 2 anos não pagam
test("R2 - Criança com 0 anos não paga", () => {
  assert.equal(precoIngresso(0, "sab", false), 0);
});

test("R2 - Criança com 1 ano não paga", () => {
  assert.equal(precoIngresso(1, "seg", false), 0);
});

test("R2 - Criança com exatamente 2 anos não paga", () => {
  assert.equal(precoIngresso(2, "ter", false), 0);
});

test("R2 - Criança com 3 anos paga inteira", () => {
  assert.equal(precoIngresso(3, "sab", false), 30);
});

test("R2 - Criança estudante com até 2 anos não paga", () => {
  assert.equal(precoIngresso(2, "sab", true), 0);
});

// R3 - Meia-entrada para estudantes
test("R3 - Estudante paga meia-entrada", () => {
  assert.equal(precoIngresso(25, "sab", true), 15);
});

test("R3 - Pessoa não estudante com 59 anos paga inteira", () => {
  assert.equal(precoIngresso(59, "sab", false), 30);
});

test("R3 - Pessoa com exatamente 60 anos paga meia-entrada", () => {
  assert.equal(precoIngresso(60, "sab", false), 15);
});

test("R3 - Pessoa com mais de 60 anos paga meia-entrada", () => {
  assert.equal(precoIngresso(75, "sab", false), 15);
});

test("R3 - Pessoa com 120 anos paga meia-entrada", () => {
  assert.equal(precoIngresso(120, "sab", false), 15);
});

// R4 - Meia-entrada não acumulativa
test("R4 - Estudante com 60 anos paga apenas uma meia-entrada", () => {
  assert.equal(precoIngresso(60, "sab", true), 15);
});

test("R4 - Estudante com mais de 60 anos paga apenas uma meia-entrada", () => {
  assert.equal(precoIngresso(70, "sab", true), 15);
});

// R5 - Desconto de 20% nas terças-feiras
test("R5 - Adulto paga R$ 24,00 na terça-feira", () => {
  assert.equal(precoIngresso(30, "ter", false), 24);
});

test("R5 - Estudante paga R$ 12,00 na terça-feira", () => {
  assert.equal(precoIngresso(25, "ter", true), 12);
});

test("R5 - Pessoa com 60 anos paga R$ 12,00 na terça-feira", () => {
  assert.equal(precoIngresso(60, "ter", false), 12);
});

test("R5 - Estudante com 60 anos recebe apenas uma meia-entrada e o desconto de terça", () => {
  assert.equal(precoIngresso(60, "ter", true), 12);
});

test("R5 - Criança de até 2 anos continua não pagando na terça-feira", () => {
  assert.equal(precoIngresso(2, "ter", false), 0);
});

test("R5 - Desconto não é aplicado em outros dias da semana", () => {
  assert.equal(precoIngresso(30, "qua", false), 30);
});

// R6 - Validação da idade
test("R6 - Deve rejeitar idade negativa", () => {
  assert.throws(() => precoIngresso(-1, "sab", false));
});

test("R6 - Deve rejeitar idade superior a 120", () => {
  assert.throws(() => precoIngresso(121, "sab", false));
});

test("R6 - Deve rejeitar idade decimal", () => {
  assert.throws(() => precoIngresso(18.5, "sab", false));
});

test("R6 - Deve rejeitar idade NaN", () => {
  assert.throws(() => precoIngresso(NaN, "sab", false));
});

test("R6 - Deve rejeitar idade infinita", () => {
  assert.throws(() => precoIngresso(Infinity, "sab", false));
});

test("R6 - Deve rejeitar idade informada como texto", () => {
  assert.throws(() => precoIngresso("20", "sab", false));
});

// R6 - Validação dos dias da semana
test("R6 - Deve aceitar todos os sete dias válidos", () => {
  const dias = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];

  for (const dia of dias) {
    assert.doesNotThrow(() => precoIngresso(30, dia, false));
  }
});

test("R6 - Deve rejeitar dia da semana inválido", () => {
  assert.throws(() => precoIngresso(30, "terça", false));
});

test("R6 - Deve rejeitar dia da semana escrito por extenso", () => {
  assert.throws(() => precoIngresso(30, "segunda", false));
});

test("R6 - Deve rejeitar dia da semana com letras maiúsculas", () => {
  assert.throws(() => precoIngresso(30, "SAB", false));
});

test("R6 - Deve rejeitar dia da semana vazio", () => {
  assert.throws(() => precoIngresso(30, "", false));
});

test("R6 - Deve rejeitar dia da semana não informado", () => {
  assert.throws(() => precoIngresso(30, undefined, false));
});
