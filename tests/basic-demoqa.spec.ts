import { test, expect } from '@playwright/test';

test.describe('Practice site', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://demoqa.com/buttons');
    });

    test.skip('has url', async ({ page }) => {
        await page.goto('https://demoqa.com/radio-button');

        await expect(page).toHaveURL(/radio-button/);
    });

    test('has buttons', async ({ page }) => {
        const clickMeButtonLoc = '//button[text()="Click Me"]';
        await page.locator(clickMeButtonLoc).waitFor({ state: 'visible' });
        await page.locator(clickMeButtonLoc).click();

        await expect(page.locator('//p[text()="You have done a dynamic click"]')).toBeVisible();
    });
});