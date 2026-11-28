const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { join } = require('node:path');
const { test } = require('node:test');

/** @param {string[]} respostas */
function jogar(respostas) {
  const resultado = spawnSync(process.execPath, [join(__dirname, '../src/quiz.js')], {
    input: respostas.join('\n') + '\n',
    encoding: 'utf8',
    timeout: 5000,
  });
  assert.ifError(resultado.error);
  assert.equal(resultado.status, 0, resultado.stderr);
  return resultado.stdout;
}

test('Mostra os acertos ao terminar o quiz', () => {
  // Dado o banco do quiz com três perguntas.
  const respostas = ['b', 'C', 'D'];

  // Quando respondo corretamente às três perguntas.
  const saida = jogar(respostas);

  // Então o resumo mostra os três acertos.
  assert.match(saida, /Resultado: 3 de 3 acertos\./);
  assert.doesNotMatch(saida, /^Para revisar:/m);
});

test('Indica quais perguntas preciso revisar', () => {
  // Dado o quiz com três perguntas.
  const respostas = ['A', 'C', 'A'];

  // Quando erro a primeira e a terceira.
  const saida = jogar(respostas);

  // Então vejo o placar e os números das questões erradas.
  assert.match(saida, /Resultado: 1 de 3 acertos\./);
  assert.match(saida, /Para revisar: 1, 3\./);
});

test('Mostra o resultado parcial sem contar perguntas não respondidas', () => {
  // Dado o quiz, com uma primeira tentativa inválida.
  const respostas = ['Z', 'b', 'A'];

  // Quando acerto a primeira, erro a segunda e encerro antes da terceira.
  const saida = jogar(respostas);

  // Então vejo duas respostas avaliadas, uma pendente e só a segunda para revisar.
  assert.match(saida, /Escolha uma das alternativas da pergunta\./);
  assert.match(saida, /Resultado parcial: 1 de 2 acertos\. 1 sem resposta\./);
  assert.doesNotMatch(saida, /^Resultado:/m);
  assert.match(saida, /Para revisar: 2\./);
});
