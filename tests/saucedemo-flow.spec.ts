import { expect } from '@playwright/test';
import { test } from '../fixture/fixture';

test.describe('Sauce Demo site', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
    });

    test('valid login', async ({ page, sauce }) => {
        await expect(sauce.textVisible("Swag Labs")).toBeVisible();

        await sauce.username.fill("standard_user");
        await sauce.password.fill("secret_sauce");
        await sauce.loginButton.click();

        await expect(sauce.textVisible("Products")).toBeVisible();

        const itemsLoc = await sauce.items.all();

        for (const item of itemsLoc) {
            const itemName = await item.locator("//div[@data-test='inventory-item-name']").textContent();
            console.log(itemName);
        }

    });
});