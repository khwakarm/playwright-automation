import { test as baseTest } from '@playwright/test'

import { MyPage } from '../pages/mypage';
import { SauceDemoPage } from '../pages/saucedemopage';

type MyFixture = {
    myPage: MyPage;
    sauceDempPage: SauceDemoPage;
}

export const test = baseTest.extend<MyFixture>({
    name: async ({ page }, use) => {
        await use(new MyPage(page));
    },
    sauce: async ({ page }, use) => {
        await use(new SauceDemoPage(page));
    }
});