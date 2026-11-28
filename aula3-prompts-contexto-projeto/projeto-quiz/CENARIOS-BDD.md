# Meus cenários BDD para a Aula 15

No material da Semana 6 encontrei o template de cenários, sem os três cenários preenchidos deste quiz. Escrevi estes três a partir do objetivo que já tinha definido para o projeto: ajudar quem estuda a saber o que precisa revisar. Registrei as expectativas Dado/Quando/Então e usei os mesmos títulos nos testes.

## Mostra os acertos ao terminar o quiz

- Dado o banco do quiz com três perguntas
- Quando respondo às três corretamente
- Então vejo `Resultado: 3 de 3 acertos.`

[Meu log de TDD do cenário 1](LOG-RED-GREEN-REFACTOR-1.md)

## Indica quais perguntas preciso revisar

- Dado o quiz com três perguntas
- Quando erro a primeira e a terceira e acerto a segunda
- Então vejo `Resultado: 1 de 3 acertos.` e `Para revisar: 1, 3.`

[Meu log de TDD do cenário 2](LOG-RED-GREEN-REFACTOR-2.md)

## Mostra o resultado parcial sem contar perguntas não respondidas

- Dado uma tentativa inválida na primeira pergunta
- Quando acerto a primeira, erro a segunda e encerro antes da terceira
- Então vejo `Resultado parcial: 1 de 2 acertos. 1 sem resposta.` e `Para revisar: 2.`

[Meu log de TDD do cenário 3](LOG-RED-GREEN-REFACTOR-3.md)

Usei o formato do [template da Semana 6](../../aula11-diagnostico-documentos-rpi/starter/EARS-BDD-template.md) e a estrutura do [exemplo da Aula 15](../../aula15-verificadores/starter/bdd-para-teste/cenario-exemplo.md).
