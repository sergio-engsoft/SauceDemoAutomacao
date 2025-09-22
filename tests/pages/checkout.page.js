export class CheckoutPage {
  constructor(page){
    this.page = page;
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postal = page.locator('[data-test="postalCode"]');
    this.continueBtn = page.locator('[data-test="continue"]');
    this.finishBtn = page.locator('[data-test="finish"]');
    this.cancelBtn = page.locator('[data-test="cancel"]');
    this.error = page.locator('.error-message-container');
    this.completeHeader = page.locator('.complete-header');
  }

  async fillCustomer(firstName, lastName, postal){
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postal.fill(postal);
  }

  async continue(){ await this.continueBtn.click(); }
  async finish(){ await this.finishBtn.click(); }
  async cancel(){ await this.cancelBtn.click(); }

  async expectError(message){
    await this.error.waitFor({ state: 'visible' });
    const txt = await this.error.textContent();
    if (!txt.includes(message)) throw new Error(`Esperado erro contendo "${message}", mas obtido: "${txt}"`);
  }

  async expectComplete(){
    await this.completeHeader.waitFor({state:'visible'});
    const txt = (await this.completeHeader.textContent()).trim();
    if (!/thank you for your order/i.test(txt)) {
      throw new Error(`Pedido não finalizado corretamente. Mensagem obtida: "${txt}"`);
    }
  }
}
