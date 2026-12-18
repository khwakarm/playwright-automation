import { type Page, type Locator } from '@playwright/test';

export class SauceDemoPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly items: Locator;

    constructor(page: Page) {
        this.page = page
        this.username = page.locator("//input[@id='user-name']");
        this.password = page.locator("//input[@id='password']");
        this.loginButton = page.getByRole('button', { name: "Login" });
        this.items = page.locator("//div[@data-test='inventory-item']");
    }

    textVisible(text: string) {
        return this.page.getByText(text);
    }

}