import { When, Given } from '../support/bdd.js';
import { BancoPage } from '../pages/BancoPage.js';

Given('abro o Banco QA', async ({ page }) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.abrirBanco();
});

When('deposito R$ {string} na conta', async ({ page }, valorDeposito) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.depositar(valorDeposito);
});