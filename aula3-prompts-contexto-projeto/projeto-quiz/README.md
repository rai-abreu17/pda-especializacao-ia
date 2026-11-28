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
