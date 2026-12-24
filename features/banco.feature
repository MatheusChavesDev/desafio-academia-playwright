# language: pt
@desafio
Funcionalidade: Depósito no Banco QA pela tela
  Como cliente do banco
  Quero depositar um valor
  Para ter saldo disponível na conta

  Cenário: Depósito com sucesso pela tela
    Dado que acesso a plataforma
    E faço login com o meu usuário do arquivo .env
    E vejo a página inicial da plataforma
    E abro o Banco QA
    Quando deposito R$ "100" na conta
    Então vejo a mensagem "Saldo adicionado com sucesso." 
