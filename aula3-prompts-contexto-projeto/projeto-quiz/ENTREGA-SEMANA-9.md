# Minha entrega da Semana 9 — Code review com subagentes

## O que revisei

Usei o [PR #5 do quiz](https://github.com/rai-abreu17/pda-especializacao-ia/pull/5), no head `f9743eb392ffe61a1dbfa92d4c39d8cd02ecf300`. O PR acrescenta o placar, a lista de perguntas para revisar, o resumo parcial e os gates de qualidade. Na aprovação inicial, registrei que não encontrei problemas e não bloquearia o merge.

## Como provei a ordem

```text
a48569c 2026-11-28T17:30:40-03:00 docs: registro a revisão independente dos subagentes
b8861be 2026-11-28T17:26:04-03:00 docs: registro meu parecer antes dos subagentes
```

Guardei o [parecer inicial](REGISTRO-REVISAO-HUMANA.md), as [saídas dos dois subagentes](REGISTRO-SUBAGENTE.md) e as 11 observações no [comparativo](REGISTRO-COMPARACAO.csv). Usei um recorte de 697 linhas do diff público. Os revisores não receberam o parecer inicial. Ambos usaram somente leitura e reportaram zero bloqueios. Na reprodução da saída omiti apenas um caminho local. [Comentário dos revisores](https://github.com/rai-abreu17/pda-especializacao-ia/pull/5#issuecomment-7245338820). [Meu resumo no PR](https://github.com/rai-abreu17/pda-especializacao-ia/pull/5#issuecomment-7245387873).

## Como usei a skill

Configurei os revisores de sinais e de segurança em `.claude/agents/`, os dois com `skills: [revisao-quiz]`, ferramenta de leitura e `disallowedTools: Write, Edit`. Usei o checklist da Semana 5 para os sinais de código. Guardei o descritor e a skill no layout `.agents` pedido no material complementar e mantive a versão em `.claude` para uso no Claude Code. [Documentação de subagentes](https://code.claude.com/docs/en/sub-agents).

## O que aceitei e o que descartei

Aceitei reforçar três asserções. Confirmo o aviso de uma resposta inválida, a ausência de questões para revisar quando todas estão corretas e o conteúdo da segunda questão devolvida pelo MCP. Fiz essas mudanças nos testes da branch da Semana 9, preservando o head do PR revisado. Rodei todos os gates locais e mantive os dez testes verdes.

Em três cópias descartáveis, omiti o aviso de entrada inválida, forcei a lista de revisão com todos os acertos e troquei a questão do MCP pela seguinte. Em cada caso, o teste anterior deixou a regressão passar e o teste reforçado falhou na asserção. O quiz real passou novamente em todos os gates.

Mantive a rotina de terminal e os controles da fronteira do MCP. A leitura complementar confirmou a existência do lockfile, a origem registrada e os hashes das dependências do MCP e as versões dos três commits das Actions. O banco atual contém três questões curadas, com gabaritos B, C e D, e os campos de texto examinados não têm caracteres de controle. Mantive a revisão de procedência como cuidado para uma futura importação de conteúdo externo. Conferi as afirmações no código. Por exemplo, a asserção de chaves na saída do MCP está em `mcp-server/tests/stdio.test.mjs:69–70` no head revisado, embora a saída de segurança cite outro trecho.

Não registrei um achado exclusivamente humano na primeira leitura. Mantive essa lacuna visível no comparativo, pois a divergência específica prevista pela rubrica não ocorreu. A utilidade pedagógica de mostrar só o número da questão para revisar ficou como uma pergunta para quem usa o quiz.

## Como explico ao dono do negócio

Uso dois assistentes para olhar mudanças antes de aprovar uma nova versão do quiz. Eles ajudam a notar quando uma verificação pode deixar passar um erro ou quando uma ferramenta ganhou acesso além do necessário. Eu ainda preciso decidir se a devolutiva ajuda quem estuda a retomar a pergunta e entender por que errou. Essa decisão depende de como as pessoas usam o quiz depois de terminar uma rodada.

O revisor de sinais deve me poupar mais tempo porque o quiz tem vários testes baseados em mensagens observáveis. Eu deixaria a descrição ainda mais específica: procurar diferenças entre a promessa do cenário, o que o teste confere e o que o aluno vê quando responde ou encerra a sessão.

## Pendências do curso

A conclusão do bloco da Alura ficou sem confirmação. O envio pelo formulário fica a cargo de quem entrega a atividade.
