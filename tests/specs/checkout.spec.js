import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import { InventoryPage } from '../pages/inventory.page.js';
import { CartPage } from '../pages/cart.page.js';
import { CheckoutPage } from '../pages/checkout.page.js';
import { usuarios, checkout } from '../fixtures/data.js';

test.describe('Fluxo de Checkout', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(usuarios.valido.username, usuarios.valido.password);
  });

  test('Iniciar checkout com sucesso', async ({ page }) => {
    const inv = new InventoryPage(page);
    await inv.addProductByName('Sauce Labs Backpack');
    const cart = new CartPage(page);
    await cart.goto();
    await cart.clickCheckout();
    await expect(page).toHaveURL(/\/checkout-step-one.html/);
  });

  test('Finalizar compra com sucesso', async ({ page }) => {
    const inv = new InventoryPage(page);
    await inv.addProductByName('Sauce Labs Backpack');
    const cart = new CartPage(page);
    await cart.goto();
    await cart.clickCheckout();
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillCustomer(checkout.valido.firstName, checkout.valido.lastName, checkout.valido.postalCode);
    await checkoutPage.continue();
    await checkoutPage.finish();
    await checkoutPage.expectComplete();
  });

  test('Erros ao deixar campos obrigatórios vazios', async ({ page }) => {
    const inv = new InventoryPage(page);
    await inv.addProductByName('Sauce Labs Backpack');
    const cart = new CartPage(page);
    await cart.goto();
    await cart.clickCheckout();
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillCustomer(checkout.semPrimeiroNome.firstName, checkout.semPrimeiroNome.lastName, checkout.semPrimeiroNome.postalCode);
    await checkoutPage.continue();
    await checkoutPage.expectError('First Name is required');
    await checkoutPage.fillCustomer(checkout.semUltimoNome.firstName, checkout.semUltimoNome.lastName, checkout.semUltimoNome.postalCode);
    await checkoutPage.continue();
    await checkoutPage.expectError('Last Name is required');
    await checkoutPage.fillCustomer(checkout.semPostal.firstName, checkout.semPostal.lastName, checkout.semPostal.postalCode);
    await checkoutPage.continue();
    await checkoutPage.expectError('Postal Code is required');
  });

  test('Cancelar checkout e voltar ao carrinho', async ({ page }) => {
    const inv = new InventoryPage(page);
    await inv.addProductByName('Sauce Labs Backpack');
    const cart = new CartPage(page);
    await cart.goto();
    await cart.clickCheckout();
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.cancel();
    await expect(page).toHaveURL(/\/cart.html/);
  });
});
