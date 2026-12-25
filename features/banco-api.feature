# language: pt
@desafio
Funcionalidade: Depósito no Banco QA pela API
  Como QA
  Quero testar o depósito pela API
  Para garantir que o valor é aceito sem depender da tela

  Cenário: Depósito com sucesso pela API
    Dado que faço login pela API com o usuário do .env
    Quando deposito R$ 100 na conta pela API
    Então a API responde com o status 201
    E a resposta traz a mensagem "Saldo adicionado com sucesso."