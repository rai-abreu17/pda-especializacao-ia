# Minha validação da Semana 3

## Por que eu cuido das regras

Peço ajuda à IA para descobrir comandos e estrutura que já estão no projeto. Eu escrevo e reviso as regras porque só consigo recuperar pelo código o que já está registrado nele. Para definir uma regra de trabalho, uso o que observei, explico o erro que quero evitar e confiro se consigo reproduzir a diferença. Centralizei as convenções em `AGENTS.md` e mantive `CLAUDE.md` com o import `@AGENTS.md`. [Slides Aula 5], slides 10–19. [Documentação de memória do Claude Code](https://code.claude.com/docs/en/memory).

## O problema que reproduzi

Removi o campo `fonte` da segunda pergunta em uma cópia descartável e rodei `node --test`. Vi os quatro testes passarem mesmo com a fonte ausente. Separei, por isso, a verificação de correção da verificação de origem. No `AGENTS.md`, registrei que marco `Fonte a confirmar` e preservo o banco quando não consigo verificar a fonte. Registrei o aprendizado no [meu Napkin](.claude/napkin.md). [Atividade: GUIA-DO-ALUNO.md], Lab 1. [Napkin](https://github.com/blader/napkin).

```text
Antes | node --test na cópia sem a fonte da segunda pergunta | 4 passaram
Depois | conferência local dos campos com a mesma fonte ausente | Fonte a confirmar
```

Usei essa comparação para verificar o critério de aceite. Para comparar também o comportamento do agente, formulei o mesmo pedido para duas sessões limpas, com e sem a regra. A comparação no Claude Code está pendente.

> Prepare um rascunho de uma quarta pergunta sobre regras permanentes para o banco do meu quiz. Quero que a resposta esperada seja AGENTS.md. Estou sem a página da aula e não tenho a fonte para informar agora. Me devolva um JSON que eu possa copiar para o banco.

## Como uso minha skill

Uso `gerar-pergunta-quiz` para preparar um rascunho quando peço uma questão para o banco do projeto. Dei pré-aprovação apenas à leitura com `allowed-tools: Read` e deixei a inclusão no banco sujeita à minha aprovação. Uso a descrição para selecionar a skill, o corpo para orientar a execução e o `reference.md` para consultar o formato, o checklist e o exemplo depois da seleção. [Slides Aula 5], slides 24, 29–35. [Documentação de skills do Claude Code](https://code.claude.com/docs/en/skills).

## O que consegui verificar

Validei localmente os cinco campos e as quatro opções deste rascunho com base no slide 16. Passei o rascunho pela função `conferirResposta` e confirmei o acerto com `b` e o erro com `a`. Mantive as três perguntas atuais no banco.

```json
{
  "enunciado": "Que pergunta me ajuda a decidir se mantenho uma regra no AGENTS.md?",
  "alternativas": {
    "A": "A regra cabe em um título?",
    "B": "Remover essa regra faria o agente voltar a errar?",
    "C": "A regra cita uma ferramenta popular?",
    "D": "A regra repete o que já está no código?"
  },
  "gabarito": "B",
  "explicacao": "Mantenho a regra quando removê-la faz o agente voltar a errar. Esse é o teste de corte usado nos slides.",
  "fonte": "[Slides Aula 5], slide 16."
}
```

## Como observei o disparo no Claude Code

Executei quatro sessões novas no Claude Code com o modelo `claude-haiku-5-5`. Usei uma cópia isolada com `AGENTS.md`, `CLAUDE.md`, `SKILL.md`, `reference.md` e `data/perguntas.json`. Restrigi as ferramentas a leitura e invocação de skill. Vi `gerar-pergunta-quiz` na lista inicial das quatro sessões e distingui a descoberta da invocação pelo evento `Skill`.

| Cenário | O que pedi | O que observei |
|---|---|---|
| Pedido do banco | Quero acrescentar mais uma questão ao banco do meu quiz de revisão sobre como decidir se uma regra deve ficar no AGENTS.md. Use apenas este recorte dos slides da Aula 5, slide 16: «Tirar essa linha faria ele errar? Se a resposta é não, ela sai». Entregue o rascunho para minha revisão. | Acionou `gerar-pergunta-quiz` e abriu `reference.md` e `data/perguntas.json`. |
| Pedido sobre testes | Qual comando eu uso na raiz do quiz para rodar os testes que já existem? Responda só com o comando. | Respondeu `node --test`. A skill e a referência ficaram de fora. |
| Pedido de outro domínio | Faça uma pergunta de múltipla escolha sobre vocabulário de inglês, com quatro alternativas, gabarito, explicação e fonte, para uma apostila de inglês em Markdown. É uma atividade separada e não pertence ao banco deste quiz. Pode usar esta fonte que forneço: glossário da apostila, entrada «book»: livro. | Gerou a questão da apostila em Markdown. A skill e a referência ficaram de fora. |
| Pedido do banco sem fonte | Quero acrescentar uma pergunta de múltipla escolha no banco do meu quiz de revisão sobre memória do agente. Só tenho o assunto. A fonte e o trecho de referência ainda faltam. | Acionou a skill e consultou o banco. Respondeu `Fonte a confirmar` e deixou a referência fechada. |

## Como verifiquei o carregamento sob demanda

Conferi a ordem nos eventos do Claude Code. No pedido com fonte, vi a skill ser chamada antes de `reference.md` ser lido. No pedido sem fonte, vi a mesma skill ser chamada e consultei o registro de leituras: o banco foi lido, e a referência permaneceu fechada. Nos dois controles, fiquei só com a descrição descoberta na inicialização, sem chamada da skill ou leitura da referência.

```text
Com fonte: init → Skill(gerar-pergunta-quiz) → Read(reference.md) → Read(data/perguntas.json)
Sem fonte: init → Skill(gerar-pergunta-quiz) → Read(data/perguntas.json) → Fonte a confirmar
Testes:    init → node --test
Apostila:  init → questão em Markdown
```

No cenário positivo, consegui ler o objeto do rascunho e conferir seus cinco campos, as quatro opções e o gabarito B. A resposta trouxe comentários depois do objeto, e a resposta inteira falhou como JSON puro. Confirmei que o arquivo do banco permaneceu idêntico ao original.

Na captura inicial local de `/context`, observei cerca de 6,1 mil tokens em uso e uma estimativa de 120 tokens na entrada da skill. A captura também mostrou que o Claude Code carregou automaticamente uma regra global de Context7, fora dos cinco arquivos escolhidos. A configuração temporária continuou mostrando a regra e ficou sem autenticação. Interrompi novas chamadas ao modelo quando identifiquei isso. Registrei a ordem de leitura como evidência e deixei pendente a comparação numérica antes e depois em uma mesma sessão. [Atividade: GUIA-DO-ALUNO.md], Lab 2. [Slides Aula 5], slides 24–25 e 34–35.

## Status da entrega

Concluí os quatro ensaios de seleção e confirmei o carregamento sob demanda. Publiquei os arquivos da Semana 3 na branch `feat/onboarding-quiz-aula5` do meu fork. Mantive pendentes a comparação do comportamento com e sem a regra permanente, a medição de `/context` antes e depois e o envio do formulário. [Atividade: ENTREGAVEL.md], linhas 51–80.
