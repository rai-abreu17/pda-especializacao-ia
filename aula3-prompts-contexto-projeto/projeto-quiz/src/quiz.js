const { createInterface } = require('node:readline');

/**
 * @typedef {object} Pergunta
 * @property {string} enunciado
 * @property {{ A: string, B: string, C: string, D: string }} alternativas
 * @property {string} gabarito
 * @property {string} explicacao
 * @property {string} fonte
 */

/**
 * @param {Pergunta} pergunta
 * @param {unknown} alternativa
 */
function conferirResposta(pergunta, alternativa) {
  const letra = typeof alternativa === 'string' ? alternativa.trim().toUpperCase() : '';

  if (!Object.hasOwn(pergunta.alternativas, letra)) {
    return {
      valida: false,
      correta: false,
      explicacao: 'Escolha uma das alternativas da pergunta.',
    };
  }

  return {
    valida: true,
    correta: letra === pergunta.gabarito,
    explicacao: pergunta.explicacao,
  };
}

async function executarQuiz() {
  /** @type {Pergunta[]} */
  const perguntas = require('../data/perguntas.json');
  const terminal = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: 'Sua resposta: ',
  });
  let indice = 0;
  let acertos = 0;
  const perguntasParaRevisar = [];

  function mostrarPergunta() {
    const { enunciado, alternativas } = perguntas[indice];
    console.log(`\n${indice + 1}. ${enunciado}`);
    for (const [letra, texto] of Object.entries(alternativas)) {
      console.log(`  ${letra}) ${texto}`);
    }
    terminal.prompt();
  }

  try {
    mostrarPergunta();

    for await (const alternativa of terminal) {
      const pergunta = perguntas[indice];
      const resultado = conferirResposta(pergunta, alternativa);

      if (!resultado.valida) {
        console.log(resultado.explicacao);
        terminal.prompt();
        continue;
      }

      const mensagem = resultado.correta ? 'Acertou!' : `A resposta é ${pergunta.gabarito}.`;
      console.log(`${mensagem} ${resultado.explicacao} ${pergunta.fonte}`);

      if (resultado.correta) {
        acertos++;
      } else {
        perguntasParaRevisar.push(indice + 1);
      }
      indice++;
      if (indice === perguntas.length) {
        break;
      }

      mostrarPergunta();
    }
  } finally {
    terminal.close();
  }

  const semResposta = perguntas.length - indice;
  if (semResposta === 0) {
    console.log(`Resultado: ${acertos} de ${indice} acertos.`);
  } else {
    console.log(`Resultado parcial: ${acertos} de ${indice} acertos. ${semResposta} sem resposta.`);
  }

  if (perguntasParaRevisar.length > 0) {
    console.log(`Para revisar: ${perguntasParaRevisar.join(', ')}.`);
  }
}

if (require.main === module) {
  executarQuiz().catch((erro) => {
    console.error(erro.message);
    process.exitCode = 1;
  });
}

module.exports = { conferirResposta };
