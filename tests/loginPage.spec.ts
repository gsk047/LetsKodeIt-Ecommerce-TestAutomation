import { expect, test } from "../fixtures/fixtures.js";
import * as credentials from "../utils/credentials.js";

test(
  "TC-001-Login-Valid login with correct credentials",
  {
    tag: ["@LoginPage", "@TC_001", "@Happy"],
  },
  async ({ page, loginpage }) => {
    await page.goto("./");
    await loginpage.enterEmail(credentials.validCredential.username);
    await loginpage.enterPassword(credentials.validCredential.password);
    await loginpage.clickLoginButton();
    await expect(page.getByText('Swag Labs')).toHaveText(
      "Swag Labs",
    );
  },
);

test(
  "TC-002-Login-Login with incorrect password",
  {
    tag: ["@LoginPage", "@TC_002", "@Unhappy"],
  },
  async ({ page, loginpage }) => {
    await page.goto('./');
    await loginpage.enterEmail(credentials.inValidCredential.username);
    await loginpage.enterPassword(credentials.inValidCredential.password); 
    await loginpage.clickLoginButton();
    await expect(page.getByText(/Epic sadface/)).toHaveText('Epic sadface: Username and password do not match any user in this service')
  },
);
