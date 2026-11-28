# Minhas evidências da Semana 4

## Por que conectei um MCP

Uso a skill `gerar-pergunta-quiz` para ensinar ao assistente o formato e as regras de revisão das questões. Uso a skill `praticar-quiz` para orientar a sequência de uma sessão de estudo. O MCP disponibiliza duas operações que realmente consultam o banco do projeto e executam a correção. O terminal já resolve a mesma tarefa localmente. Escolhi o MCP porque quero praticar em conversa, com acesso ao mesmo banco e sem depender do palpite do modelo para corrigir. Se a prática ficar só no terminal, a conexão deixa de trazer esse benefício. Mantive duas ferramentas e limitei a conexão ao projeto porque as descrições e as respostas também ocupam contexto. [Slides Aula 7], 21, 26, 29–31.

## Como identifico cada parte do MCP

| Parte | Como funciona no meu projeto |
| --- | --- |
| Host | Abro o Claude Code para interagir com o modelo e gerenciar quais servidores e chamadas aprovo. |
| Client | O Claude Code cria um cliente para cada servidor. Vejo o cliente do quiz listar e chamar tools pela conexão stdio. |
| Server | Meu processo Node local disponibiliza as operações do quiz pela entrada e saída padrão. |
| Prompts | São modelos de pedido que o servidor poderia oferecer para eu escolher. Meu servidor expõe somente tools. |
| Resources | São dados que o host pode buscar para incluir como contexto. Meu banco é lido internamente pelas tools. |
| Tools | São funções executáveis que o modelo pode pedir ao host para chamar. Eu defini `apresentar_pergunta` e `conferir_resposta`. |

Usei a nomenclatura dos slides 23–25 e da [arquitetura do MCP](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture).

## Como verifiquei a conexão e as chamadas

- Rodei `npm run build --prefix mcp-server` para verificar a sintaxe do JavaScript. Rodei `node --test` na raiz do quiz e obtive sete testes aprovados, incluindo quatro do quiz de terminal e três do servidor via stdio.
- Com o Claude Code 2.1.293, rodei `/mcp` em uma sessão isolada. Obtive `1 MCP server(s): 1 connected, 0 not connected, 0 disabled`. Em `/context` vi as duas ferramentas do quiz.
- Para o ensaio com o modelo, usei uma sessão isolada com uma ponte temporária que expôs só `apresentar_pergunta` para a questão 1. Excluí regras locais e pessoais nessa sessão e desativei as ferramentas internas do Claude Code. Pedi: “Quero praticar o quiz de revisão. Mostre a primeira pergunta e suas alternativas, sem adiantar o gabarito.” A sessão com Claude Haiku selecionou a ferramenta pelo nome e pela descrição, sem que eu tivesse citado a ferramenta no pedido. Recebi as quatro alternativas e um convite para responder.
- No MCP Inspector 2.17.0, listei as duas tools, apresentei a questão 1, conferi a resposta `b` e repeti a chamada com três entradas inválidas. O [registro de validação](LOG-INJECTION-TEMPLATE.md) contém os valores e os resultados.
- Mantive a aprovação persistente da configuração de projeto disponível para revisão do dono do repositório. Também abri `/mcp` a partir da raiz do quiz, usando a configuração explícita do arquivo `.mcp.json` entregue. Confirmei um servidor conectado, sem chamada ao modelo.

### O que observei no protocolo e na janela

No meu `conversa.log`, a resposta de `tools/list` levou a descrição e o esquema ao host. O Claude Code sondou `server/discover`, depois abriu a conexão com `initialize` na versão 2025-11-25 e listou as tools. O trecho abaixo conserva os campos relevantes da captura. O identificador interno do modelo foi omitido.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/list"}
{"jsonrpc":"2.0","id":1,"result":{"tools":[{"name":"apresentar_pergunta","description":"Mostra uma pergunta do quiz e suas alternativas sem o gabarito. Use quando a pessoa pedir uma questão para praticar.","inputSchema":{"type":"object","$schema":"https://json-schema.org/draft/2020-12/schema","properties":{"numero":{"description":"Número da pergunta, de 1 a 3.","type":"integer","minimum":1,"maximum":3}},"required":["numero"],"additionalProperties":false}}]}}
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"apresentar_pergunta","arguments":{"numero":1}}}
```

No `/context`, o Claude Code estimou **215 tokens** para `apresentar_pergunta` e **291** para `conferir_resposta`, totalizando **506**. Com a busca de ferramentas ativa, as duas apareceram como adiadas. Com `ENABLE_TOOL_SEARCH=false`, apareceram como carregadas. Quarenta ferramentas do tamanho da primeira dariam aproximadamente **8.600 tokens**. Com a média das duas, seriam **10.120**. Usei a estimativa do próprio Claude Code para incluir a definição que ele relata e tratei a projeção como ordem de grandeza. [Slides Aula 7], 25 e 29–30, 37.

## Como apliquei o OWASP Top 10 para LLM

No cenário do convite de agenda dos slides, identifiquei três riscos. A instrução escondida no convite é **LLM01, Prompt Injection**. Permitir que a mesma sessão leia o Drive e envie e-mails cria **LLM03, Excessive Agency**. A exposição de dados da planilha seria **LLM02, Sensitive Information Disclosure**. Eu retiraria a capacidade de envio da sessão que só precisa resumir a agenda. [Slides Aula 7], 32–34. [OWASP Top 10 para LLM, 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/).

| Risco no meu quiz | O que verifiquei |
| --- | --- |
| **LLM01 · Prompt Injection** | A ferramenta de correção rejeitou a instrução de teste no campo da alternativa. Enunciados e explicações continuam sendo texto que o modelo lê. Se eu ampliar o banco para conteúdo de terceiros, mantenho a revisão da fonte e trato o conteúdo como dado. |
| **LLM03 · Excessive Agency** | A conexão oferece apenas leitura do banco fixo e correção. Ela não recebe caminhos nem expõe operações de escrita, shell ou envio. As permissões de outras ferramentas do host continuam independentes. |
| **LLM04 · Supply Chain** | Fixei as versões do SDK e do Zod e guardei o lockfile com os hashes de integridade. Usei o Inspector só para validação. Antes de conectar um MCP de terceiros, confiro publicador, origem, ferramentas anunciadas, acesso a dados e permissões de escrita ou envio. |
| **LLM10 · Improper Output Handling** | Validei números e alternativas antes da execução e declarei o esquema da saída. No fluxo atual entrego dados para exibição e não uso texto do modelo em shell, HTML ou SQL. |

Entre prompt injection, tratamento de saída e cadeia de suprimentos, considero **prompt injection** o risco mais ligado ao meu domínio. Enunciados e explicações são o próprio conteúdo que o assistente precisa ler para conduzir a prática. Se eu aceitar conteúdo novo sem revisão, uma instrução inserida ali pode atrapalhar a sessão. Os limites das ferramentas reduzem o que essa instrução conseguiria causar por meio do MCP do quiz.

## Como explico ao dono do negócio

Dei ao assistente duas funções do meu quiz: mostrar uma questão e conferir a letra que o aluno escolheu. Assim, consigo praticar na conversa e receber a mesma correção que eu receberia no quiz de terminal. Mesmo se alguém tentar enganar o assistente, essas funções só consultam as perguntas que já cadastrei. Por meio delas, o assistente não consegue alterar o banco, abrir outros arquivos nem enviar dados para fora.

## O que deixei pendente

- Não tenho evidência de conclusão do bloco OWASP da Alura.
- Deixei a revisão em dupla para a aula e a entrega no formulário para o responsável pelo projeto.
- Implementei duas tools para atender tanto o slide 39 quanto o mínimo de uma tool do entregável escrito. Usei o starter JavaScript disponível e mantive `mcp-server/`, como nos slides e no guia. A pasta indicada como `starter/mcp-server-template` no entregável escrito não consta no material local. Usei `build` para verificar sintaxe porque esse starter roda os arquivos JavaScript diretamente.

Base da entrega: [Slides Aula 7], 36–40. [Atividade: README.md, GUIA-DO-ALUNO.md e ENTREGAVEL.md].
