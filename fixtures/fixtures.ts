import {test as baseTest} from "@playwright/test";
import { LoginPage } from "../pages/loginPage.js";

type fixture = {
    loginpage: LoginPage;
}

const loginTestPage = baseTest.extend<fixture>({
    loginpage: async ({page}, use) => {
        await use(new LoginPage(page));
    }
})

export const test = loginTestPage;
export const expect = loginTestPage.expect;
