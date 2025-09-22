export class ProductPage {
  constructor(page){
    this.page = page;
    this.title = page.locator('.inventory_details_name');
    this.description = page.locator('.inventory_details_desc');
    this.price = page.locator('.inventory_details_price');
    this.addBtn = page.locator('button:has-text("Add to cart")');
    this.removeBtn = page.locator('button:has-text("Remove")');
  }

  async addToCart(){ await this.addBtn.click(); }
  async removeFromCart(){ await this.removeBtn.click(); }
}
