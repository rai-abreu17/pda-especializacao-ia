# Meu formato para perguntas do quiz

## Como monto o objeto

| Campo | O que coloco |
|---|---|
| `enunciado` | Uma pergunta clara com uma única resposta correta. |
| `alternativas` | Um objeto com exatamente as chaves `A`, `B`, `C` e `D`, cada uma com um texto distinto. |
| `gabarito` | Uma letra maiúscula entre `A` e `D` que aponta para a resposta correta. |
| `explicacao` | Uma ou duas frases sobre por que a resposta está certa. |
| `fonte` | A referência que conferi, com o ponto que sustenta a resposta, como página, slide, capítulo ou trecho. |

## Como confiro antes de devolver

- Confiro se a pergunta e o gabarito são sustentados pelo material disponível e se apenas uma opção está correta.
- Uso alternativas plausíveis, verifico que todas são distintas e comparo o enunciado ao banco para evitar repetição.
- Devolvo apenas o objeto JSON, com os cinco campos acima e sem envolver em cerca de código.

## Exemplo que uso para conferir o formato

```json
{
  "enunciado": "Em que arquivo guardo exemplos detalhados para consultar só quando uma skill precisar deles?",
  "alternativas": {
    "A": "No nome da skill",
    "B": "Na descrição da skill",
    "C": "No arquivo reference.md",
    "D": "No comando que abre a sessão"
  },
  "gabarito": "C",
  "explicacao": "Guardo os detalhes na referência e só abro o arquivo quando a tarefa exige a consulta.",
  "fonte": "[Slides Aula 5], slide 24"
}
```
