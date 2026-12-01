# Sistema de Estacionamento

## Problema

Hoje o controle de entrada e saída de veículos é feito em papel. Fica difícil saber quantas vagas ainda estão livres, a mesma placa pode ser anotada duas vezes e as informações se perdem quando a folha é extraviada ou fica ilegível.

## Objetivo

Criar um sistema web simples que registre a entrada e a saída de veículos pela placa e mostre, na hora, quantas vagas estão livres e quais veículos estão estacionados.

## Usuários

O operador da portaria, que registra as entradas e saídas, e o responsável pelo estacionamento, que acompanha a ocupação.

## Entrevista com o cliente

1. Pergunta: Quantas vagas o estacionamento tem no total?
   Resposta: 50 vagas.

2. Pergunta: Qual formato de placa deve ser aceito?
   Resposta: Placas com 7 caracteres, tanto no modelo antigo (ABC1234) quanto no Mercosul (ABC1D23).

3. Pergunta: O que deve acontecer quando o estacionamento estiver lotado?
   Resposta: O sistema deve impedir novas entradas e avisar o operador.

4. Pergunta: É preciso guardar o horário de entrada e de saída de cada veículo?
   Resposta: "Seria bom", mas não é obrigatório na primeira versão. (não confirmado)

5. Pergunta: O estacionamento é pago? Como a cobrança é calculada?
   Resposta: O cliente ainda não decidiu se vai cobrar. (não confirmado)

6. Pergunta: Os dados precisam continuar salvos se a página for fechada?
   Resposta: O cliente não soube responder. (não confirmado)

7. Pergunta: Mais de uma pessoa vai usar o sistema ao mesmo tempo?
   Resposta: Não, por enquanto só um computador, na portaria.

## Requisitos funcionais

RF01 - O sistema deve permitir registrar a entrada de um veículo informando a placa.

RF02 - O sistema deve permitir registrar a saída de um veículo que está estacionado.

RF03 - O sistema deve exibir a quantidade de vagas livres, atualizada a cada entrada e saída.

RF04 - O sistema deve listar os veículos que estão estacionados no momento.

RF05 - O sistema deve mostrar um aviso quando uma entrada não puder ser registrada.

## Regras de negócio

RN01 - O estacionamento tem capacidade máxima de 50 vagas.

RN02 - Não é permitido registrar entrada quando todas as vagas estiverem ocupadas.

RN03 - A placa é obrigatória e deve ter no máximo 7 caracteres.

RN04 - A placa é salva sempre em letras maiúsculas.

RN05 - Um veículo que já está estacionado não pode ter uma nova entrada registrada.

RN06 - Só é possível registrar a saída de um veículo que esteja na lista de estacionados.

## Dúvidas pendentes

- O sistema deve guardar data e hora de entrada e saída? É preciso manter um histórico?
- Haverá cobrança? Se sim, qual regra (por hora, diária, tolerância inicial)?
- A lista de veículos precisa continuar salva depois que a página for recarregada?
- O sistema deve validar o formato da placa ou só exigir que o campo não fique vazio?
