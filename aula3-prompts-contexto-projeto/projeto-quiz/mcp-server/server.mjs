import { McpServer } from '@modelcontextprotocol/server';
import { StdioServerTransport } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';
import { apresentarPergunta, corrigirResposta, totalPerguntas } from './ferramentas.mjs';

const server = new McpServer({ name: 'mcp-quiz', version: '1.0.0' });

const numeroDaPergunta = z.number().int().min(1).max(totalPerguntas)
  .describe(`Número da pergunta, de 1 a ${totalPerguntas}.`);

const alternativa = z.enum(['A', 'B', 'C', 'D', 'a', 'b', 'c', 'd'])
  .describe('Letra A, B, C ou D. Aceita minúsculas.');

const leituraLocal = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };

/**
 * @template {Record<string, unknown>} Dados
 * @param {Dados} dados
 * @returns {{ content: [{ type: 'text', text: string }], structuredContent: Dados }}
 */
function resposta(dados) {
  return {
    content: [{ type: 'text', text: JSON.stringify(dados) }],
    structuredContent: dados,
  };
}

server.registerTool('apresentar_pergunta', {
  description: 'Mostra uma pergunta do quiz e suas alternativas sem o gabarito. Use quando a pessoa pedir uma questão para praticar.',
  inputSchema: z.strictObject({ numero: numeroDaPergunta }),
  outputSchema: z.strictObject({
    numero: numeroDaPergunta,
    enunciado: z.string(),
    alternativas: z.strictObject({ A: z.string(), B: z.string(), C: z.string(), D: z.string() }),
  }),
  annotations: leituraLocal,
}, async ({ numero }) => resposta(apresentarPergunta(numero)));

server.registerTool('conferir_resposta', {
  description: 'Corrige a alternativa informada pela pessoa e devolve a explicação e a fonte. Use quando a pessoa responder uma pergunta do quiz.',
  inputSchema: z.strictObject({ numero: numeroDaPergunta, alternativa }),
  outputSchema: z.strictObject({
    correta: z.boolean(),
    explicacao: z.string(),
    fonte: z.string(),
  }),
  annotations: leituraLocal,
}, async ({ numero, alternativa }) => resposta(corrigirResposta(numero, alternativa)));

await server.connect(new StdioServerTransport());
