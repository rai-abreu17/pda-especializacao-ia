---
name: gerar-pergunta-quiz
description: Gero ou reviso uma pergunta de múltipla escolha para o banco data/perguntas.json do Quiz de revisão. Uso quando recebo um pedido para criar, corrigir ou validar um item desse banco com alternativas A–D, gabarito, explicação e fonte. Pedidos sobre documentação, testes, terminal ou bancos de outros projetos ficam fora do meu escopo.
allowed-tools: Read
---

# Como preparo uma pergunta para meu quiz

1. Confirmo que o pedido trata de uma pergunta do meu banco. Se a fonte estiver ausente ou sem trecho verificável, respondo `Fonte a confirmar`, explico o que falta e deixo o banco intacto.
2. Quando tenho a fonte, leio [reference.md](reference.md) para aplicar o formato exato e o checklist. Consulto `data/perguntas.json` para localizar a questão em revisão ou evitar repetir uma pergunta existente.
3. Entrego um rascunho de um único objeto JSON no formato da referência. Mantenho os arquivos intactos até a aprovação da inclusão por quem mantém o banco.

## Como delimito o pedido

- Uso para “Quero uma questão a mais sobre contexto para o banco do meu quiz, com base neste trecho”.
- Deixo de fora “Qual comando roda os testes do quiz?” e “Crie uma questão para um quiz de outro projeto”.
