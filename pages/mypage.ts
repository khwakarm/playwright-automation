import { type Page, type Locator } from '@playwright/test';

export class MyPage {

    readonly page: Page
    readonly clickMeButtonLoc: Locator;

    constructor(page: Page) {
        this.page = page
        this.clickMeButtonLoc = page.locator('//button[text()="Click Me"]');
    }

    textVisible(text:string){
        return this.page.locator(`//p[text()="${text}"]`);
    }

}