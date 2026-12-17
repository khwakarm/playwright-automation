import { test, expect } from '@playwright/test';

test.describe('Render different tabs', () => {
    test('render using event', async ({ page, context }) => {
        await page.goto("https://demoqa.com/links")
        const pagePromise = context.waitForEvent('page')
        await page.locator('(//a[text()="Home"])[1]').click()
        const newTab = await pagePromise
        await newTab.waitForLoadState();
        await newTab.bringToFront();
        await page.bringToFront()
    })
    test.skip('render using titles', async ({ page, context }) => {
        await page.goto("https://demoqa.com/links")
        await page.locator('(//a[text()="Home"])[1]').click()
        const allTabs = context.pages()
        const targetTab = allTabs.find(async (tab) => (await tab.title()).includes("demosite"))
        if (targetTab) {
            await targetTab?.bringToFront()
            await targetTab?.waitForTimeout(5000)
        } else {
            console.log("No Target tab found")
        }
        await page.bringToFront()
    })
})