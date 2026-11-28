# Quiz de revisão

## Meu projeto

Criei um quiz de múltipla escolha com correção imediata para ajudar quem estuda para uma prova a descobrir o que precisa revisar.
Uso JavaScript com Node.js 26 no ambiente da atividade e os recursos que já vêm com ele.

## Como rodo

- Rodo o quiz na raiz do projeto com `node src/quiz.js`.
- Rodo os testes na raiz do projeto com `node --test`.

## Como seleciono e isolo o contexto

- Para revisar perguntas, explicações e fontes, começo por `data/perguntas.json`.
- Para alterar a correção, começo por `conferirResposta` em `src/quiz.js` e pelo caso relevante em `tests/quiz.test.js`.
- Para revisar o fluxo do terminal, começo por `executarQuiz` em `src/quiz.js`.
- Para retomar decisões e resultados, abro “Como especifiquei e revisei o quiz” ou “Bloco assíncrono equivalente” no `README.md`.
- Quando preciso revisar conteúdo e lógica, trato cada tarefa em uma sessão ou verificação própria e reúno só as conclusões.

## Minhas convenções

- Peço um plano e dou minha aprovação antes de criar ou alterar arquivos.
- Uso os testes como especificação e preservo as expectativas ao corrigir a implementação.
- Rodo `node --test` antes de concluir alterações e aprovo novas dependências antes de incluí-las.
- Uso nomes descritivos em português e letras maiúsculas de A a D para os gabaritos.
- Prefiro mudanças focadas e explicações em português sobre o que mudou, o que foi verificado e quais dúvidas restam.

## Meu resumo de retomada

Tenho três perguntas locais com gabarito, explicação e fonte, e confirmo a correção com `node --test`. Para retomar, abro só os arquivos da tarefa e consulto meu registro no `README.md`, onde deixei o curso oficial da Alura pendente.
