import { expect } from '@playwright/test';
import { test } from '../fixture/fixture';

test.describe('Practice site', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://demoqa.com/buttons');
    });

    test('has buttons', async ({ page, name }) => {
        
        await name.clickMeButtonLoc.waitFor({ state: 'visible' });
        await name.clickMeButtonLoc.click();

        await expect(name.textVisible("You have done a dynamic click")).toBeVisible();
    });
});