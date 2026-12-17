import { test as baseTest } from '@playwright/test'

import { MyPage } from '../pages/mypage';

type MyFixture = {
    myPage: MyPage;
}

export const test = baseTest.extend<MyFixture>({
    name: async ({page}, use)=>{
        await use (new MyPage(page));
    }
});