import { createRequire } from 'node:module';
import quiz from '../src/quiz.js';

const require = createRequire(import.meta.url);
/** @type {import('../src/quiz.js').Pergunta[]} */
const perguntas = require('../data/perguntas.json');

export const totalPerguntas = perguntas.length;

/** @param {number} numero */
export function apresentarPergunta(numero) {
  const { enunciado, alternativas } = perguntas[numero - 1];
  const { A, B, C, D } = alternativas;
  return { numero, enunciado, alternativas: { A, B, C, D } };
}

/**
 * @param {number} numero
 * @param {string} alternativa
 */
export function corrigirResposta(numero, alternativa) {
  const pergunta = perguntas[numero - 1];
  const { correta, explicacao } = quiz.conferirResposta(pergunta, alternativa);
  return { correta, explicacao, fonte: pergunta.fonte };
}
