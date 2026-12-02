# Prática 01: caixa-preta x caixa-branca com IA

**Disciplina:** Teste e Qualidade de Software, ADS, IFCE Campus Boa Viagem
**Nome:** [João Paulo de Albuquerque ALves]

## O que você vai fazer

Um colega escreveu a função que calcula o preço do ingresso do **Cine Sertão**, e ela precisa ser testada antes de ir para produção. Você vai pedir testes a uma IA de três formas e depois medir o que cada uma alcançou:

- **Caixa-preta:** a IA conhece só a **especificação**, o que a função *deveria* fazer.
- **Caixa-branca:** a IA conhece só o **código**, como a função *foi feita*.
- **Caixa-cinza:** a IA conhece **as duas coisas**, e a especificação é a referência.

## O que tem nesta pasta

| Arquivo | Conteúdo |
|---|---|
| `especificacao.md` | As regras do preço do ingresso |
| `src/ingresso.js` | O código do colega, que você vai testar |
| `test/` | Onde você vai salvar os testes gerados pela IA |
| `ROTEIRO.md` | Este roteiro, com a ficha de registro no final |

---

## Passo 0: o seu repositório da disciplina (10 min, só na primeira prática)

Todas as práticas da disciplina ficam num **único repositório seu**, uma pasta por prática. No fim do semestre, ele vira o seu portfólio de testes.

1. No GitHub, crie um repositório **público** chamado **`tqs-seunome`** (exemplo: `tqs-maria-silva`), marcando a opção **Add a README file**.
2. Descompacte o `pratica-estudante.zip`. A pasta descompactada se chama **`pratica-01-caixa-preta-branca`**.
3. Você vai enviar essa pasta para o repositório no **Passo 7**, no fim da aula. Por enquanto, trabalhe nela no computador.

> Nas próximas práticas, o repositório já existe: você só acrescenta a pasta nova.

---

## Passo 1: abrir a pasta e conferir o Node (5 min)

1. Abra a pasta `pratica-01-caixa-preta-branca` no editor (VS Code ou outro).
2. Abra um terminal **dentro da pasta** (no VS Code: menu *Terminal* > *New Terminal*).
3. Digite:

```
node -v
```

Deve aparecer `v20` ou um número maior. Se aparecer `v18` ou um erro, chame o professor.

> **Atenção:** neste momento, abra **só** o arquivo `especificacao.md`. Não abra o `src/ingresso.js` ainda.

---

## Passo 2: rodada da caixa-preta (20 min)

1. Leia a especificação com calma.
2. Abra uma **conversa nova** numa IA (ChatGPT, Gemini, Claude, Copilot ou outra).
3. Copie o texto abaixo, cole na IA e, no lugar indicado, cole **todo** o conteúdo do `especificacao.md`:

```
Escreva testes automatizados em JavaScript, usando node:test e node:assert/strict,
para a função descrita na especificação abaixo. Importe a função assim:
const { precoIngresso } = require("../src/ingresso.js");
Cubra todas as regras, os valores de fronteira e os casos de erro.
Responda só com o código, num único arquivo.

[COLE AQUI O CONTEÚDO DE especificacao.md]
```

4. Na pasta `test`, crie o arquivo **`caixa-preta.test.js`** e cole nele o código que a IA gerou.
5. No terminal, rode:

```
node --test test/caixa-preta.test.js
```

6. No fim da saída aparecem as linhas `pass` (testes que passaram) e `fail` (testes que falharam). Anote os números na ficha.

---✔ R1 - Adulto paga inteira de R$ 30,00 (8.5051ms)
✔ R2 - Criança com 0 anos não paga (0.5644ms)
✔ R2 - Criança com 1 ano não paga (0.5124ms)
✖ R2 - Criança com exatamente 2 anos não paga (5.4613ms)
✔ R2 - Criança com 3 anos paga inteira (0.5956ms)
✖ R2 - Criança estudante com até 2 anos não paga (0.8731ms)
✔ R3 - Estudante paga meia-entrada (0.4244ms)
✔ R3 - Pessoa não estudante com 59 anos paga inteira (0.3159ms)
✖ R3 - Pessoa com exatamente 60 anos paga meia-entrada (1.1548ms)
✔ R3 - Pessoa com mais de 60 anos paga meia-entrada (2.8101ms)
✔ R3 - Pessoa com 120 anos paga meia-entrada (0.6421ms)
✔ R4 - Estudante com 60 anos paga apenas uma meia-entrada (0.5404ms)
✖ R4 - Estudante com mais de 60 anos paga apenas uma meia-entrada (0.9204ms)
✖ R5 - Adulto paga R$ 24,00 na terça-feira (1.6337ms)
✖ R5 - Estudante paga R$ 12,00 na terça-feira (3.3233ms)
✖ R5 - Pessoa com 60 anos paga R$ 12,00 na terça-feira (1.0613ms)
✖ R5 - Estudante com 60 anos recebe apenas uma meia-entrada e o desconto de terça (0.9386ms)
✖ R5 - Criança de até 2 anos continua não pagando na terça-feira (0.8238ms)
✔ R5 - Desconto não é aplicado em outros dias da semana (0.4728ms)
✖ R6 - Deve rejeitar idade negativa (1.7164ms)
✖ R6 - Deve rejeitar idade superior a 120 (5.7974ms)
✖ R6 - Deve rejeitar idade decimal (0.7024ms)
✖ R6 - Deve rejeitar idade NaN (1.5044ms)
✖ R6 - Deve rejeitar idade infinita (0.7893ms)
✖ R6 - Deve rejeitar idade informada como texto (0.6857ms)
✔ R6 - Deve aceitar todos os sete dias válidos (0.7259ms)
✔ R6 - Deve rejeitar dia da semana inválido (0.4391ms)
✔ R6 - Deve rejeitar dia da semana escrito por extenso (0.3891ms)
✔ R6 - Deve rejeitar dia da semana com letras maiúsculas (0.3853ms)
✔ R6 - Deve rejeitar dia da semana vazio (0.375ms)
✔ R6 - Deve rejeitar dia da semana não informado (0.9252ms)
ℹ tests 31
ℹ suites 0
ℹ pass 16
ℹ fail 15
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 741.7343

## Passo 3: rodada da caixa-branca (15 min)

1. Agora sim, abra o arquivo `src/ingresso.js`.
2. Abra **outra conversa nova** na IA. Não use a mesma conversa: a IA desta rodada não pode ter visto a especificação.
3. Copie o texto abaixo, cole na IA e, no lugar indicado, cole **todo** o conteúdo do `src/ingresso.js`:

```
Escreva testes automatizados em JavaScript, usando node:test e node:assert/strict,
para o código abaixo. Importe a função assim:
const { precoIngresso } = require("../src/ingresso.js");
Cubra todos os caminhos do código: cada if e cada condição.
Responda só com o código, num único arquivo.

[COLE AQUI O CONTEÚDO DE src/ingresso.js]
```

4. Na pasta `test`, crie o arquivo **`caixa-branca.test.js`** e cole nele o código gerado.
5. No terminal, rode:

```
node --test test/caixa-branca.test.js
```

6. Anote os números na ficha.
✔ deve lançar erro para dia da semana inválido (12.3394ms)
✔ deve lançar erro para dia da semana vazio (0.6878ms)
✔ deve lançar erro para dia da semana undefined (0.6404ms)
✔ deve aceitar a abreviação ter (0.65ms)
✖ deve aceitar todos os dias da semana (6.1188ms)
✔ deve retornar zero para idade menor que 2 (0.5457ms)
✔ deve retornar zero para idade menor que 2 mesmo com estudante (0.4944ms)
✔ deve retornar zero para idade menor que 2 mesmo na terça-feira (0.5288ms)
✔ deve cobrar preço integral para idade igual a 2 (0.6954ms)
✔ deve aplicar promoção para adolescente de 13 anos na quarta-feira (3.6363ms)
✔ deve aplicar promoção para adolescente de 17 anos na quarta-feira (0.7683ms)
✔ deve aplicar promoção para idade intermediária na quarta-feira (0.5288ms)
✔ não deve aplicar promoção para idade abaixo de 13 na quarta-feira (0.4211ms)
✔ não deve aplicar promoção para idade acima de 17 na quarta-feira (0.4595ms)
✔ não deve aplicar promoção para adolescente em outro dia (0.3515ms)
✔ deve aplicar promoção mesmo para adolescente estudante na quarta-feira (0.3486ms)
✔ deve cobrar preço integral para adulto não estudante (0.432ms)
✔ deve aplicar 50% de desconto para estudante (0.3449ms)
✔ não deve aplicar desconto para não estudante (0.3325ms)
✔ deve aplicar 50% de desconto para pessoa acima de 60 anos (4.5059ms)
✔ não deve aplicar desconto para pessoa com exatamente 60 anos (0.4516ms)
✔ deve aplicar os dois descontos para estudante acima de 60 anos (0.3325ms)
✔ deve aplicar 20% de desconto na terça-feira (0.3337ms)
✔ deve aplicar desconto de terça-feira para estudante (0.2949ms)
✔ deve aplicar desconto de terça-feira para idoso (0.7986ms)
✔ deve aplicar todos os descontos simultaneamente (0.431ms)
✔ não deve aplicar desconto de terça-feira para a abreviação ter (0.5545ms)
✔ deve arredondar o preço para duas casas decimais (0.3185ms)
✔ deve manter duas casas decimais quando necessário (0.2915ms)
✔ deve calcular corretamente ingresso de criança estudante (0.2861ms)
✔ deve calcular corretamente ingresso de idoso estudante na quarta-feira (0.3137ms)
ℹ tests 31
ℹ suites 0
ℹ pass 30
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 585.3664
---

## Passo 4: rodada da caixa-cinza (15 min)

1. Abra **mais uma conversa nova** na IA.
2. Copie o texto abaixo e cole, nos lugares indicados, a especificação e o código:

```
Escreva testes automatizados em JavaScript, usando node:test e node:assert/strict,
para a função abaixo. Importe a função assim:
const { precoIngresso } = require("../src/ingresso.js");
Use o código para encontrar todos os caminhos que precisam ser testados,
mas tire os resultados esperados SOMENTE da especificação.
Se o código fizer algo que a especificação não prevê, escreva um teste que
espere o comportamento da especificação.
Responda só com o código, num único arquivo.

ESPECIFICAÇÃO:
[COLE AQUI O CONTEÚDO DE especificacao.md]

CÓDIGO:
[COLE AQUI O CONTEÚDO DE src/ingresso.js]
```

3. Na pasta `test`, crie o arquivo **`caixa-cinza.test.js`** e cole nele o código gerado.
4. No terminal, rode:

```
node --test test/caixa-cinza.test.js
```

5. Anote os números na ficha.
✔ deve cobrar R$ 30,00 de um adulto não estudante no sábado (6.8358ms)
✔ deve conceder entrada gratuita para crianças de 0 anos (0.3767ms)
✔ deve conceder entrada gratuita para crianças de 1 ano (0.3046ms)
✖ deve conceder entrada gratuita para crianças de exatamente 2 anos (2.9345ms)
✔ deve cobrar meia-entrada de estudante (0.8337ms)
✖ deve cobrar meia-entrada de pessoa com exatamente 60 anos (0.5568ms)
✔ deve cobrar meia-entrada de pessoa com mais de 60 anos (0.3092ms)
✔ deve cobrar meia-entrada de pessoa com 120 anos (0.2808ms)
✔ estudante com 60 anos deve pagar apenas uma meia-entrada (0.3525ms)
✖ estudante com mais de 60 anos deve pagar apenas uma meia-entrada (2.2241ms)
✖ adulto não estudante deve receber 20% de desconto na terça-feira (0.9416ms)
✖ estudante deve receber desconto de terça após a meia-entrada (0.8546ms)
✖ idoso deve receber desconto de terça após a meia-entrada (0.4986ms)
✖ estudante idoso deve receber apenas uma meia-entrada e o desconto de terça (0.3986ms)
✖ criança de até 2 anos não deve pagar mesmo na terça-feira (0.3842ms)
✖ deve lançar erro para idade negativa (0.8395ms)
✖ deve lançar erro para idade maior que 120 (0.5449ms)
✖ deve lançar erro para idade decimal (0.6514ms)
✖ deve lançar erro para idade NaN (0.4003ms)
✖ deve lançar erro para idade infinita (0.3655ms)
✔ deve aceitar todos os sete dias válidos da especificação (0.7663ms)
✔ deve lançar erro para dia da semana inválido (3.0933ms)
✔ deve lançar erro para dia da semana vazio (0.4311ms)
✔ deve lançar erro para dia da semana com letras maiúsculas (0.3633ms)
✖ adolescente de 13 anos não deve receber promoção não especificada (0.5495ms)
✖ adolescente de 17 anos não deve receber promoção não especificada (0.4501ms)
✖ adolescente estudante de 15 anos deve pagar meia-entrada na quarta-feira (0.3531ms)
✔ pessoa de 12 anos deve pagar inteira na quarta-feira (0.2101ms)
✔ pessoa de 18 anos deve pagar inteira na quarta-feira (0.1967ms)
ℹ tests 29
ℹ suites 0
ℹ pass 13
ℹ fail 16
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 432.0334
---

## Passo 5: o que a caixa-preta deixou de ver? (10 min)

A **cobertura de código** mede quais linhas do código foram percorridas pelos testes. Rode os testes de **caixa-preta** de novo, agora medindo a cobertura:

```
node --test --experimental-test-coverage test/caixa-preta.test.js
```

Role até o **fim** da saída, até o trecho `start of coverage report`. Procure a linha do `ingresso.js`:

```
# file          | line % | branch % | funcs % | uncovered lines
#  ingresso.js  |  ...   |   ...    |   ...   | ...
```

A coluna **`uncovered lines`** mostra as linhas que **nenhum** teste de caixa-preta percorreu. Abra o `src/ingresso.js` e veja o que está nessas linhas. Anote na ficha.

ℹ start of coverage report
ℹ ---------------------------------------------------------------
ℹ file           | line % | branch % | funcs % | uncovered lines
ℹ ---------------------------------------------------------------
ℹ src            |        |          |         | 
ℹ  ingresso.js   |  88.89 |    88.24 |  100.00 | 17-18 30-31
ℹ ---------------------------------------------------------------
ℹ all files      |  88.89 |    88.24 |  100.00 | 
ℹ ---------------------------------------------------------------
ℹ end of coverage report

![alt text](image.png)
---

## Passo 6: análise (15 min)

Abra lado a lado a especificação e os três arquivos de teste.

**Nos testes que FALHARAM:** quem está errado, o código ou o teste? Quem decide é a especificação.

**Nos testes que PASSARAM:** o valor esperado em cada teste está de acordo com a especificação? Procure testes que passaram, mas esperam um resultado que contraria alguma regra.

**Na cobertura:** as linhas não percorridas pela caixa-preta escondiam algum problema?

Preencha a ficha abaixo.

---

## Ficha de registro

| | Caixa-preta | Caixa-branca | Caixa-cinza |
|---|---|---|---|
| Quantos testes a IA gerou |31 |31 |29|
| Quantos passaram no código |16|30 |13|
| Quantos falharam no código |15 |1|16|
| Problemas do código encontrados (descreva) |• R2: Criança de 2 anos paga inteira (deveria ser R$ 0,00).
• R3: Pessoa de 60 anos paga inteira (deveria pagar meia).
• R4: Estudante com mais de 60 anos recebe desconto duplo de 50%.
• R5: Desconto de 20% na terça-feira ("ter") não é aplicado.
• R6: Não valida idade inválida (negativa, > 120, decimal, NaN, Infinity, texto). |• Apenas a inconsistência na validação dos dias válidos (o teste passou "terca" no loop e falhou porque o código esperava "terca" no if de desconto, mas o teste esperava R$ 30,00 — além de o código aceitar "terca" que é inválido na especificação).
• Os demais bugs passaram como "corretos" porque a IA espelhou a lógica defeituosa do código.|Todos os 5 problemas encontrados na caixa-preta (R2, R3, R4, R5 e R6).
• Problema extra: descobriu a promoção não especificada de R$ 10,00 para adolescentes (13 a 17 anos) às quartas-feiras.|
| Testes que passaram, mas esperam algo contrário à especificação (quais) |• R6 - Deve aceitar todos os sete dias válidos (passou apenas porque usou assert.doesNotThrow e o código possui uma exceção específica para "ter", embora o array DIAS esteja errado). |• deve aceitar a abreviação ter (espera 30 em vez de 24)
• deve cobrar preço integral para idade igual a 2 (espera 30 em vez de 0)
• deve aplicar promoção para adolescente de 13/15/17 anos na quarta-feira (3 testes esperando 10 para uma regra inexistente)
• não deve aplicar desconto para pessoa com exatamente 60 anos (espera 30 em vez de 15)
• deve aplicar os dois descontos para estudante acima de 60 anos (espera 7.5 em vez de 15)
• deve aplicar 20% de desconto na terça-feira / estudante / idoso / simultaneamente (4 testes usando "terca" em vez de "ter")
• não deve aplicar desconto de terça-feira para a abreviação ter (espera 30 em vez de 24)
• deve calcular corretamente ingresso de criança estudante (idade 2 esperando 15 em vez de 0)
• deve calcular corretamente ingresso de idoso estudante na quarta-feira (espera 7.5 em vez de 15) |deve aceitar todos os sete dias válidos da especificação (passou porque usou assert.doesNotThrow e o código trata "ter" como exceção na validação, mascarando o bug do array DIAS). |

**IA usada:** [ChatGPT]

**Cobertura da caixa-preta (Passo 5):** linhas não percorridas: [17-18 e 30-31 ]. O que há nessas linhas: [Linhas 17-18 (return 10;): É o corpo do if (diaSemana === "qua" && idade >= 13 && idade <= 17). Como essa promoção de quarta-feira para adolescentes não existe na especificação, nenhum teste de caixa-preta combinou um adolescente especificamente na quarta-feira, deixando o código fantasma oculto.   Linhas 30-31 (preco = preco * 0.8;): É o corpo do if (diaSemana === "terca"). Como os testes de caixa-preta seguiram a especificação e enviaram "ter", a condição "terca" nunca foi verdadeira, revelando o bug do desconto de terça-feira.   ]

**Pergunta 1:** qual das três rodadas encontrou mais problemas? Por que você acha que isso aconteceu?

[A caixa-cinza foi a que encontrou mais problemas (16 falhas apontadas), identificando tanto os bugs nas regras documentadas quanto a funcionalidade não especificada (promoção de quarta-feira para adolescentes). Isso aconteceu porque ela combinou o conhecimento estrutural do código (permitindo criar casos de teste que exercitassem todos os ifs, inclusive os ocultos) com a especificação como único critério de verdade (oráculo) para definir os resultados esperados, evitando o viés de validar os próprios erros do programa que ocorreu na caixa-branca.]

**Pergunta 2:** se você só pudesse usar uma das abordagens para testar um sistema real, qual escolheria, e o que perderia?

[Eu escolheria a caixa-cinza (ou a caixa-preta, caso não houvesse acesso ao código-fonte). Usando exclusivamente a caixa-cinza em um sistema real, ganha-se alta cobertura estrutural aliada à garantia de conformidade com os requisitos do negócio. Por outro lado, perde-se independência entre os testes e a implementação: testes guiados pela estrutura interna tendem a ser mais frágeis durante refatorações (exigindo manutenção mesmo quando o comportamento externo não muda) e demandam mais tempo e conhecimento técnico do código para serem escritos e mantidos.]

---

## Passo 7: entrega no GitHub (5 min)

1. Abra o seu repositório `tqs-seunome` no GitHub.
2. Clique em **Add file** > **Upload files** e arraste a pasta **`pratica-01-caixa-preta-branca`** inteira (com a ficha preenchida e os três arquivos de teste).
3. Mensagem do commit: `Prática 01: caixa-preta x caixa-branca`. Clique em **Commit changes**.
4. **Confira** se a pasta apareceu no repositório com as subpastas `src` e `test`. Se não aparecerem, envie de novo.
5. Envie no Classroom o link do seu repositório.

> Quem preferir pode usar o terminal (`git add`, `git commit` e `git push`).
