# Minha decisão de escopo

## O servidor

- Escolhi o Quiz, domínio 3 do catálogo da Semana 2. Quero praticar uma pergunta por vez no Claude Code e conferir a resposta com o mesmo critério do quiz de terminal.
- Vou rodar o servidor via stdio, na minha máquina, em escopo local para testar. Para reproduzir a conexão no projeto, vou versionar uma configuração sem chaves e com caminho relativo à raiz do quiz.
- Vou consultar só o banco local já revisado em `data/perguntas.json` e reaproveitar `conferirResposta` de `src/quiz.js`. Vou usar a numeração do banco atual, que não tem identificadores próprios.

## `apresentar_pergunta`

- Vou aceitar o número inteiro de uma pergunta existente e devolver apenas número, enunciado e alternativas A–D.
- Vou construir a saída campo por campo. O cliente não recebe outros itens do banco, gabarito, explicação ou fonte nessa chamada.

## `conferir_resposta`

- Vou aceitar o número da pergunta e uma letra A–D, aceitando minúsculas. Vou devolver se a resposta está correta, uma explicação curta e a fonte.
- Vou tratar resposta errada como uma tentativa válida. Para número inexistente ou argumentos inválidos, vou devolver erro sem interromper a conexão.

## Limites que vou verificar

- Nenhuma ferramenta vai aceitar caminhos, texto livre, comandos ou campos extras. Vou usar um esquema estrito em cada uma.
- Nenhuma ferramenta vai gravar no banco, acessar arquivos escolhidos pelo agente, chamar a rede ou iniciar subprocessos. O caminho de importação do banco vai ser fixo no código.
- Vou manter as respostas em dados estruturados. O servidor não vai transformar texto do modelo em comando, consulta SQL ou HTML.
- O banco atual foi revisado por mim e traz enunciados, alternativas e explicações a partir das fontes do curso. Vou tratar esses textos como dados. Outro conector com acesso a arquivos ou envio continuaria sendo uma capacidade do host, fora dos limites que este servidor controla.
- A separação entre apresentar e corrigir serve ao fluxo de estudo. Quem pode chamar a correção pode experimentar uma alternativa sem ter respondido na conversa.

## Por que escolhi MCP

Eu já consigo jogar no terminal. O MCP vale neste caso porque quero jogar na conversa e ainda consultar a mesma fonte e executar a mesma correção. Minha skill da Semana 3 continua ensinando como redigir questões. A ferramenta vai executar as operações do quiz com argumentos limitados. Vou usar duas tools para cobrir os dois passos e manter a lista curta.

Baseei esta decisão nos slides 21, 24, 26, 29, 31 e 39 e no arquivo `starter/decisao-escopo-template.md` da atividade.
