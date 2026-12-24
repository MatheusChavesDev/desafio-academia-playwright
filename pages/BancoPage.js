export class BancoPage {
  constructor(page) {
    this.page = page;
    this.campoDeposito = page.getByLabel('Valor do depósito');
    this.botaoDeposito = page.getByRole('button', { name: 'Adicionar saldo'});
    this.botaoMenuLateral = page.getByRole('button', { name: 'Abrir menu'});
    this.botaoBancoQA = page.getByRole('button', { name: 'Banco QA'});
  }

  async abrirBanco() {
    await this.botaoMenuLateral.click();
    await this.botaoBancoQA.click();
  }

  async depositar(valorDeposito) {
    await this.campoDeposito.fill(valorDeposito);
    await this.botaoDeposito.click();
  }
}