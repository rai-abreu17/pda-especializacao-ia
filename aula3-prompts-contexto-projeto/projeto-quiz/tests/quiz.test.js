const assert = require('node:assert/strict');
const { test } = require('node:test');
const { conferirResposta } = require('../src/quiz');
const [pergunta] = require('../data/perguntas.json');

test('marca a alternativa certa como acerto e devolve a explicação', () => {
  assert.deepEqual(conferirResposta(pergunta, 'B'), {
    valida: true,
    correta: true,
    explicacao: pergunta.explicacao,
  });
});

test('diferencia uma alternativa errada de uma entrada inválida', () => {
  assert.deepEqual(conferirResposta(pergunta, 'A'), {
    valida: true,
    correta: false,
    explicacao: pergunta.explicacao,
  });
});

test('aceita a letra da alternativa em minúscula', () => {
  assert.deepEqual(conferirResposta(pergunta, 'b'), {
    valida: true,
    correta: true,
    explicacao: pergunta.explicacao,
  });
});

test('orienta o aluno quando a alternativa não existe', () => {
  assert.deepEqual(conferirResposta(pergunta, 'Z'), {
    valida: false,
    correta: false,
    explicacao: 'Escolha uma das alternativas da pergunta.',
  });
});
