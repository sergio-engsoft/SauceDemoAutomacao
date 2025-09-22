export class CartPage {
  constructor(page){
    this.page = page;
    this.items = page.locator('.cart_item');
    this.checkoutBtn = page.locator('[data-test="checkout"]');
    this.continueShopping = page.locator('[data-test="continue-shopping"]');
    this.removeBtn = page.locator('button:text-is("Remove")');
  }

  async goto(){ await this.page.goto('/cart.html'); }

  async getItems(){
    return this.items.locator('.inventory_item_name').allTextContents();
  }

  async clickCheckout(){ await this.checkoutBtn.click(); }
  async clickContinueShopping(){ await this.continueShopping.click(); }
}
