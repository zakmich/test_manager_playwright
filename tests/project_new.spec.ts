import { test, expect } from '@playwright/test';

test.describe('New project setting up', () => {

test('New Project', async ({ page }) => {
  await page.goto('https://test-manager-8si3.onrender.com/');
  await page.waitForLoadState("domcontentloaded")
  await page.getByRole('link', { name: '🏢 Nowy Projekt' }).first().click();
  await page.getByRole('textbox', { name: 'Np. Sklep Internetowy v2' }).fill('Test Manager');
  await page.getByRole('textbox', { name: 'Krótki opis projektu...' }).fill('Test Manager is a tool which makes testing easier.');
  await page.getByRole('button', { name: '💾 Utwórz Projekt' }).click();

  await expect(page.getByText('Test Manager is a tool which').first()).toContainText('Test Manager is a tool which');
});


test('New Test Case', async ({ page }) => {
  await page.goto('https://test-manager-8si3.onrender.com/');
  await page.getByRole('link', { name: '📃 Nowy Przypadek Testowy' }).click();
  await page.locator('#id_project').selectOption('1');
  await page.getByRole('textbox', { name: 'Wpisz tytuł testu' }).fill('New Test Case');
  await page.locator('#id_priority').selectOption('H');
  await page.locator('#id_steps').fill('1. Otwórz stronę https://test-manager-8si3.onrender.com/\n2. Kliknij link "Nowy Przypadek Testowy"\n3. Wypełnij potrzebne pola.\n4. Kliknij przycisk "Zapisz zmiany"');
  await page.locator('#id_expected_result').fill('Przypadek testowy jest widoczny w bazie przypadków testowych');
  await page.getByRole('button', { name: '💾 Zapisz zmiany' }).click();

  await expect(page.getByText('New Test Case').first()).toContainText('New Test Case');
});


test('New Test Run', async ({ page }) => {
  await page.goto('https://test-manager-8si3.onrender.com/');
  await page.getByRole('link', { name: '🚀 Nowy Test Run' }).first().click();
  await page.getByRole('textbox', { name: 'np. Regresja v1.0' }).fill('Test Manager v1');
  await page.locator('#id_project').selectOption('1');
  await page.getByRole('button', { name: '🚀 Start Testów' }).click();

  await expect(page.getByRole('heading', { name: 'Test Manager v1' })).toContainText('Test Manager v1');
});
});