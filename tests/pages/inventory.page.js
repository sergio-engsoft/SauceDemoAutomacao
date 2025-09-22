export class InventoryPage {
  constructor(page){
    this.page = page;
    this.title = this.page.locator('.title');
    this.productNames = this.page.locator('.inventory_item_name');
    this.productPrices = this.page.locator('.inventory_item_price');
    this.cartBadge = this.page.locator('.shopping_cart_badge');
    this.menuBtn = this.page.locator('#react-burger-menu-btn');
    this.logoutLink = this.page.locator('#logout_sidebar_link');
    this.sortSelect = this.page.locator('[data-test="product-sort-container"]');
  }

  async addProductByName(name){
    const btn = this.page.locator(`.inventory_item:has-text("${name}") button`);
    await btn.click();
  }

  async removeProductByName(name){
    const btn = this.page.locator(`.inventory_item:has-text("${name}") button`);
    await btn.click();
  }

  async openProductByName(name){
    await this.page.locator('.inventory_item_name', { hasText: name }).click();
  }

  async getProductNames(){
    await this.productNames.first().waitFor({ state: 'visible' });
    return this.productNames.allTextContents();
  }

  async getProductPrices(){
    await this.productPrices.first().waitFor({ state: 'visible' }); 
    const prices = await this.productPrices.allTextContents();
    return prices.map(price => parseFloat(price.replace('$', '')));
  }

  async sortBy(optionVisibleText){
    await this.sortSelect.selectOption({ label: optionVisibleText });
  }

  async openMenu(){ await this.menuBtn.click(); }
  async logout(){ await this.logoutLink.click(); }
}