# Desafio de automação do Banco QA

Testes automatizados do depósito no Banco QA, um módulo da plataforma Testa aí QA (https://projeto-front-automacao.vercel.app/), feitos pela tela e pela API.

## O que é testado

- Depósito com sucesso no Banco QA pela tela:
Nesse cenário o teste: acessa a página; faz login do usuário; abre o Banco QA; deposita R$ 100,00 na conta; confere a mensagem de sucesso.

- Depósito com sucesso no Banco QA pela API:
Nesse cenário o teste: faz o login; confere se o login foi realizado com sucesso; deposita R$ 100,00 na conta; confere o status 201 na resposta; confere a mensagem de sucesso, tudo via API.

## Como rodar

1. Instale as dependências: `npm install`
2. Instale o navegador: `npx playwright install chromium`
3. Copie o `.env.example` para `.env` e coloque o seu usuário do site
   - `USUARIO_EMAIL`: o e-mail do usuário
   - `USUARIO_SENHA`: a senha do usuário
   - OBS: o usuário precisa existir previamente no site, criado pela aba "Cadastro"
4. Rode os testes do desafio: `npm test -- --grep "@desafio"`   (Esperado: 2 passed)
5. Veja o relatório: `npm run report`

- Para ver o navegador abrindo: `npm run test:headed -- --grep "@desafio"`
- Para rodar todos os testes: `npm test`
- Caso a mensagem "Muitas tentativas de login" apareça, espere 1 minuto e rode de novo: é um limite do site
