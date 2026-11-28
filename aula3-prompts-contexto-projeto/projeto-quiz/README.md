# Quiz de revisão

Criei um quiz para ajudar quem estuda para uma prova a descobrir o que precisa revisar.

## Por que criei este projeto

Quero ajudar quem costuma estudar para uma prova só relendo o material. Com o quiz, ajudo essa pessoa a descobrir o que ainda não sabe responder. Para isso, apresento perguntas de múltipla escolha e dou uma explicação curta logo depois de cada resposta. Assim, ajudo o aluno a decidir o que revisar antes da prova.

## Como rodo o quiz

Uso o Node.js e rodo os comandos abaixo na raiz do projeto.

```text
node src/quiz.js
```

Digito a letra da alternativa e recebo a correção antes de passar para a próxima pergunta. Se digito uma letra inválida, tento novamente na mesma pergunta.

Para verificar a correção, rodo `node --test`.

## Como organizei as pastas

```text
projeto-quiz/
├── CLAUDE.md            # Contexto, comandos e convenções do projeto
├── README.md            # Apresentação, comandos e registro do bloco assíncrono
├── data/
│   └── perguntas.json   # Enunciados, alternativas, gabaritos, explicações e fontes
├── src/
│   └── quiz.js          # Quiz de terminal e função conferirResposta
└── tests/
    └── quiz.test.js     # Testes de acerto, erro, minúscula e alternativa inválida
```

## Como especifiquei e revisei o quiz

> Quero um quiz de múltipla escolha com três perguntas para revisar para uma prova. Preciso de um gabarito e uma explicação curta por pergunta, da função exportada `conferirResposta` e de arquivos separados para perguntas, código e testes. Se eu informar `b` para uma pergunta cujo gabarito é B, quero receber `{ valida: true, correta: true, explicacao: ... }`. Quero testar acerto, erro, minúscula e alternativa inválida com `node:test`.

Parti de uma proposta que conferia uma única resposta. Na revisão, acrescentei três perguntas com explicações imediatas e defini resultados distintos para uma resposta errada e uma entrada inválida. Usei um exemplo e indiquei o formato de saída para tornar o pedido verificável. [PDF Prompt], pp. 62–67 e 194–196. [Slides Context], slides 15–18. [Atividade: ENTREGAVEL.md], linhas 85–96.

## Bloco assíncrono equivalente

Estudei o livro de Engenharia de Prompt, os slides de Context Engineering e a transcrição de Rules, Skills, MCPs e Subagents. Com esses materiais, fiz uma prática de seleção, isolamento, escrita e compressão no meu quiz. [Atividade: GUIA-DO-ALUNO.md], linhas 29–38.

**Deixei o curso oficial da Alura pendente.** Na minha conta, encontrei o aviso “Indisponível no plano atual” e recebi “Sem acesso” quando tentei abrir o primeiro vídeo. Registrei abaixo a prática que consegui realizar com os três materiais.

| Estratégia | Como apliquei no quiz | Base que usei |
|---|---|---|
| **Seleção** | Organizei no `CLAUDE.md` por onde começo cada tarefa. Para revisar perguntas e fontes, abro o JSON. Para revisar a correção, abro a função e o teste correspondente. Consulto este registro quando preciso retomar o trabalho ou mostrar o que verifiquei. | [PDF Prompt], pp. 96–101. [Vídeo], 00:11:05. |
| **Isolamento** | Separei a conferência do conteúdo e a da lógica em duas execuções. Na primeira, li apenas o JSON e conferi alternativas, gabaritos, explicações e fontes das três perguntas. Na segunda, rodei `node --test` e obtive quatro testes aprovados. Reuni só os resultados neste registro. | [Vídeo], 00:02:00 e 00:14:10. [Slides Context], slides 31–36. |
| **Escrita** | Registrei no `CLAUDE.md` os comandos, as regras de teste e os pontos de entrada por tipo de tarefa. Guardei neste README as decisões da revisão e a pendência do curso para recuperar essas informações em outra sessão. | [PDF Prompt], pp. 96–101. [Slides Context], slides 33–35. |
| **Compressão** | Reduzi o contexto de retomada a duas frases no fim do `CLAUDE.md`. Guardei o estado do quiz, o comando para reverificá-lo e a pendência da Alura. Uso esse resumo para começar uma nova sessão quando o checklist indica que a conversa perdeu o foco. | [PDF Prompt], pp. 70–72 e 100–101. [Slides Context], slides 31–32 e 36. |

## Como faço o onboarding do meu quiz

Uso [AGENTS.md](AGENTS.md) como fonte das regras de projeto e mantenho [CLAUDE.md](CLAUDE.md) como ponte. Peço ajuda à IA para levantar a stack, os comandos e a estrutura, mas decido quais regras ficam com base no que observei e consigo verificar. A IA pode extrair o que já está no código. Eu preciso contar onde uma resposta plausível já causou problema e o que espero que aconteça na próxima vez. [Slides Aula 5], slides 10–16. [Documentação de memória do Claude Code](https://code.claude.com/docs/en/memory).

Uso [gerar-pergunta-quiz](.claude/skills/gerar-pergunta-quiz/SKILL.md) para criar ou revisar rascunhos de questões do meu banco. Posso compartilhar a pasta completa em `.claude/skills/` de outro projeto que use o mesmo formato e abrir uma nova sessão na raiz. A descrição ajuda o agente a selecionar a skill, o corpo orienta o trabalho e eu deixo o formato e os exemplos em [reference.md](.claude/skills/gerar-pergunta-quiz/reference.md), para consulta sob demanda. [Slides Aula 5], slides 21–24 e 29–35. [Documentação de skills do Claude Code](https://code.claude.com/docs/en/skills).

Mantenho o [Napkin](.claude/napkin.md) como memória de falhas reproduzidas e de correções que quero lembrar. Consulto esse histórico quando ele ajuda na tarefa. Registro meus ensaios e os resultados no [relatório da Semana 3](VALIDACAO-SEMANA-3.md). [Napkin](https://github.com/blader/napkin).

## Como uso o MCP no meu quiz

Na raiz do quiz, instalo as dependências fixadas e verifico os testes.

```text
npm ci --prefix mcp-server --ignore-scripts
npm run build --prefix mcp-server
node --test
```

Abro o Claude Code na raiz do quiz para revisar e aprovar o servidor `quiz` da configuração `.mcp.json`. Confiro `/mcp` e peço “Mostre a primeira pergunta do meu quiz”. Depois respondo com a letra da minha escolha. Para abrir uma sessão que use só este servidor MCP, rodo `claude --strict-mcp-config --mcp-config ./.mcp.json` na mesma pasta. Posso usar a skill [praticar-quiz](.claude/skills/praticar-quiz/SKILL.md) para orientar esse fluxo.

Uso duas ferramentas de leitura. A primeira mostra apenas o enunciado e as alternativas da pergunta escolhida. A segunda usa a mesma correção do quiz de terminal e retorna resultado, explicação e fonte.

Registrei o que o servidor pode fazer na [decisão de escopo](DECISAO-ESCOPO.md), o que observei no Claude Code nas [evidências da Semana 4](EVIDENCIAS.md) e o que aconteceu com entradas inválidas no [registro de validação](LOG-INJECTION-TEMPLATE.md).

## Como verifico as mudanças no quiz

Uso Node.js 22.13 ou mais recente. Instalo as dependências do quiz e do MCP, depois rodo os quatro gates.

```text
npm ci --ignore-scripts
npm ci --prefix mcp-server --ignore-scripts
npm run verify
```

Depois do build, posso jogar com `node dist/src/quiz.js`. Ao terminar ou interromper a sessão, vejo o placar e os números das questões que errei. Consultei os [cenários BDD](CENARIOS-BDD.md) para definir esse comportamento e registrei os resultados na [entrega da Aula 15](ENTREGA-AULA15.md).
