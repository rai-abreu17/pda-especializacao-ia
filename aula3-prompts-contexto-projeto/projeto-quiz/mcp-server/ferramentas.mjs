import { createRequire } from 'node:module';
import quiz from '../src/quiz.js';

const require = createRequire(import.meta.url);
const perguntas = require('../data/perguntas.json');

export const totalPerguntas = perguntas.length;

export function apresentarPergunta(numero) {
  const { enunciado, alternativas } = perguntas[numero - 1];
  const { A, B, C, D } = alternativas;
  return { numero, enunciado, alternativas: { A, B, C, D } };
}

export function corrigirResposta(numero, alternativa) {
  const pergunta = perguntas[numero - 1];
  const { correta, explicacao } = quiz.conferirResposta(pergunta, alternativa);
  return { correta, explicacao, fonte: pergunta.fonte };
}
