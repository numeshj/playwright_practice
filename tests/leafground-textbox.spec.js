// @ts-check
import { test, expect } from '@playwright/test';

// Recorded flow for Leafground text box interactions
// Run with: npx playwright test tests/leafground-textbox.spec.js --headed

test('leafground text box flow', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://www.leafground.com/input.xhtml');

  const nameInput = page.getByRole('textbox', { name: 'Babu Manickam' });
  await nameInput.fill('Numesh');

  await page.locator('input[name="j_idt88:j_idt91"]').fill('Chennai India');

  const clearableInput = page.locator('input[name="j_idt88:j_idt95"]');
  await clearableInput.fill('Can you clear me, please');
  await clearableInput.clear();

  await page.getByRole('textbox', { name: 'Your email and tab' }).fill('num@gmail.com');
  await page.getByRole('textbox', { name: 'About yourself' }).fill('Its me');

  const richText = page.locator('.ql-editor').first();
  await richText.fill('Test automation content');

  await page.locator('#j_idt106\\:thisform\\:age').press('Enter');

  await page.getByRole('textbox', { name: 'Username' }).click();
  const searchBox = page.getByRole('textbox', { name: 'Search', exact: true });
  await searchBox.fill('Num');

  await page.locator('#j_idt106\\:j_idt116_input').click();
  await page.getByRole('cell', { name: '4', exact: true }).click();
});
