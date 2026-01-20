import { test, expect } from '@playwright/test';

test.describe('New project setting up', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('')
  });

  test('New Project', async ({ page }) => {
    //Arrange
    const projectName = 'Test Manager';
    const projectDescribe =
      'Test Manager is a tool which makes testing easier.';
    const expectedText = 'Test Manager is a tool which';

    //Act
    await page.waitForLoadState('domcontentloaded');
    await page.getByRole('link', { name: '🏢 Nowy Projekt' }).first().click();
    await page
      .getByRole('textbox', { name: 'Np. Sklep Internetowy v2' })
      .fill(projectName);
    await page
      .getByRole('textbox', { name: 'Krótki opis projektu...' })
      .fill(projectDescribe);
    await page.getByRole('button', { name: '💾 Utwórz Projekt' }).click();

    //Assert
    await expect(page.getByText(expectedText).first()).toBeVisible();
  });

  test('New Test Case', async ({ page }) => {
    //Arrange
    const url = 'https://test-manager-8si3.onrender.com/';
    const testCaseTitle = 'New Test Case';
    const projectId = '1';
    const testPriority = 'H';
    const stepOne = `1. Otwórz stronę ${url}`;
    const stepTwo = '2. Kliknij link "Nowy Przypadek Testowy"';
    const stepThree = '3. Wypełnij potrzebne pola.';
    const stepFour = '4. Kliknij przycisk "Zapisz zmiany"';
    const expectedResult =
      'Przypadek testowy jest widoczny w bazie przypadków testowych';

    //Act
    await page.getByRole('link', { name: '📃 Nowy Przypadek Testowy' }).click();
    await page.locator('#id_project').selectOption(projectId);
    await page
      .getByRole('textbox', { name: 'Wpisz tytuł testu' })
      .fill(testCaseTitle);
    await page.locator('#id_priority').selectOption(testPriority);
    await page
      .locator('#id_steps')
      .fill(`${stepOne},\n2. ${stepTwo}\n3. ${stepThree}\n4. ${stepFour}`);
    await page.locator('#id_expected_result').fill(expectedResult);
    await page.getByRole('button', { name: '💾 Zapisz zmiany' }).click();

    //Assert
    await expect(page.getByText(testCaseTitle).first()).toBeVisible();
  });

  test('New Test Run', async ({ page }) => {
    await page.goto('https://test-manager-8si3.onrender.com/');
    await page.getByRole('link', { name: '🚀 Nowy Test Run' }).first().click();
    await page
      .getByRole('textbox', { name: 'np. Regresja v1.0' })
      .fill('Test Manager v1');
    await page.locator('#id_project').selectOption('1');
    await page.getByRole('button', { name: '🚀 Start Testów' }).click();

    await expect(
      page.getByRole('heading', { name: 'Test Manager v1' }),
    ).toBeVisible();
  });
});
