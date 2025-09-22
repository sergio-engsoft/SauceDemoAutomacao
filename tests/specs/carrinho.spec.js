import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import { InventoryPage } from '../pages/inventory.page.js';
import { CartPage } from '../pages/cart.page.js';
import { usuarios } from '../fixtures/data.js';

test.describe('Fluxo de Carrinho', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(usuarios.valido.username, usuarios.valido.password);
  });

  test('Adicionar e remover produto na tela de produtos', async ({ page }) => {
    const inv = new InventoryPage(page);
    await inv.addProductByName('Sauce Labs Backpack');
    await expect(inv.cartBadge).toHaveText('1');
    await inv.removeProductByName('Sauce Labs Backpack');
    await expect(inv.cartBadge).not.toBeVisible();
  });

  test('Adicionar múltiplos produtos', async ({ page }) => {
    const inv = new InventoryPage(page);
    await inv.addProductByName('Sauce Labs Backpack');
    await inv.addProductByName('Sauce Labs Bike Light');
    await expect(inv.cartBadge).toHaveText('2');
  });

  test('Acessar carrinho e validar itens', async ({ page }) => {
    const inv = new InventoryPage(page);
    await inv.addProductByName('Sauce Labs Backpack');
    const cart = new CartPage(page);
    await cart.goto();
    const items = await cart.getItems();
    expect(items).toContain('Sauce Labs Backpack');
  });

  test('Remover item dentro do carrinho', async ({ page }) => {
    const inv = new InventoryPage(page);
    await inv.addProductByName('Sauce Labs Backpack');
    const cart = new CartPage(page);
    await cart.goto();
    await cart.items.locator('button', { hasText: 'Remove' }).first().click();
    const badge = page.locator('.shopping_cart_badge');
    await expect(badge).not.toBeVisible();
  });

  test('Continuar comprando e voltar para produtos', async ({ page }) => {
    const inv = new InventoryPage(page);
    await inv.addProductByName('Sauce Labs Backpack');
    const cart = new CartPage(page);
    await cart.goto();
    await cart.clickContinueShopping();
    await expect(page).toHaveURL(/\/inventory.html/);
  });
});
