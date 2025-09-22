import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import { InventoryPage } from '../pages/inventory.page.js';
import { usuarios } from '../fixtures/data.js';

test.describe('Fluxo de Login e Logout', () => {
  test('Login com sucesso', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(usuarios.valido.username, usuarios.valido.password);
    const inv = new InventoryPage(page);
    await expect(inv.title).toHaveText('Products');
  });

  test('Login com credenciais incorretas', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(usuarios.invalido.username, usuarios.invalido.password);
    await login.expectError('Username and password do not match');
  });

  test('Login com usuário bloqueado', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(usuarios.bloqueado.username, usuarios.bloqueado.password);
    await login.expectError('Sorry, this user has been locked out');
  });

  test('Login com campos vazios', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('', usuarios.valido.password);
    await login.expectError('Username is required');
    await login.goto();
    await login.login(usuarios.valido.username, '');
    await login.expectError('Password is required');
  });

  test('Logout com sucesso', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(usuarios.valido.username, usuarios.valido.password);
    const inv = new InventoryPage(page);
    await inv.openMenu();
    await inv.logout();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });
});
