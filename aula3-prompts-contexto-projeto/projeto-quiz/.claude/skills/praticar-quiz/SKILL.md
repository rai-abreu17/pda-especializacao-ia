---
name: praticar-quiz
description: Conduzo uma sessão de prática com o banco existente do quiz. Uso quando a pessoa quer responder perguntas e receber correção.
---

1. Uso `mcp__quiz__apresentar_pergunta` para obter a questão pedida. Se a pessoa quer começar e não indicou um número, começo pela primeira.
2. Mostro o enunciado e as alternativas. Aguardo a letra da pessoa.
3. Uso `mcp__quiz__conferir_resposta` com o número da pergunta e a letra recebida. Devolvo o resultado, a explicação e a fonte fornecidos.
4. Se a ferramenta recusar a entrada, peço uma letra A–D. Se o MCP estiver desconectado, indico como conectá-lo no README.
