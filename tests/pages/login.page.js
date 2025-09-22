export class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page){
    this.page = page;
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginBtn = page.locator('#login-button');
    this.error = page.locator('h3[data-test="error"]');
  }

  async goto(){ await this.page.goto('/'); }

  async login(username, password){
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();
  }

  async expectError(message){
    await this.error.waitFor({ state: 'visible' });
    const txt = await this.error.textContent();
    if (!txt.includes(message)) throw new Error(`Expected error to include "${message}", got "${txt}"`);
  }
}
