---
name: revisao-quiz
description: Confiro mudanças no placar, no banco e nas ferramentas do quiz. Uso quando reviso um diff do projeto.
---

- Confiro se resposta válida avança a sessão uma vez, se tentativa inválida mantém a questão e se o resumo separa erro de pergunta sem resposta.
- Confiro se a apresentação de questão preserva o gabarito e se a correção usa o banco fixo, sem ampliar a permissão de leitura.
- Confiro se o teste afirma um resultado esperado observável e se o diff preserva os contratos do terminal e do MCP.

Registro cada achado como `BLOQUEIA`, `SUGESTÃO` ou `DÚVIDA`, com arquivo, linha do head, evidência, impacto e justificativa. Marco o que precisa de verificação extra. Se nenhum achado for sustentado, digo isso. Respeito o escopo de cada revisor e uso apenas o diff fornecido.
