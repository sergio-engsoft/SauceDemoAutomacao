import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import { InventoryPage } from '../pages/inventory.page.js';
import { usuarios } from '../fixtures/data.js';

test.describe('Fluxo de Produtos e Ordenação', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(usuarios.valido.username, usuarios.valido.password);
  });

  test('Validar informações de produto na lista e detalhes', async ({ page }) => {
    const inv = new InventoryPage(page);
    const names = await inv.getProductNames();
    expect(names.length).toBeGreaterThan(0);
    await inv.openProductByName('Sauce Labs Backpack');
    await expect(page.locator('.inventory_details_name')).toHaveText('Sauce Labs Backpack');
  });

  test('Ordenar produtos por nome A-Z e Z-A', async ({ page }) => {
    const inv = new InventoryPage(page);
    await inv.sortBy('Name (A to Z)');
    const namesAZ = await inv.getProductNames();
    const sortedNamesAZ = [...namesAZ].sort();
    expect(namesAZ).toEqual(sortedNamesAZ);

    await inv.sortBy('Name (Z to A)');
    const namesZA = await inv.getProductNames();
    const sortedNamesZA = [...namesZA].sort().reverse();
    expect(namesZA).toEqual(sortedNamesZA);
    
  });

  test('Ordenar produtos por preço', async ({ page }) => {
    const inv = new InventoryPage(page);
    
    await inv.sortBy('Price (low to high)');
    const pricesLoHi = await inv.getProductPrices();
    const sortedPricesLoHi = [...pricesLoHi].sort((a, b) => a - b);
    expect(pricesLoHi).toEqual(sortedPricesLoHi);

    await inv.sortBy('Price (high to low)');
    const pricesHiLo = await inv.getProductPrices();
    const sortedPricesHiLo = [...pricesHiLo].sort((a, b) => b - a);
    expect(pricesHiLo).toEqual(sortedPricesHiLo);
  });
});