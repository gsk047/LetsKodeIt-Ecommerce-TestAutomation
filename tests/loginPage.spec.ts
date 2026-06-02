import { expect, test } from "../fixtures/fixtures.js";

test(
  "TC-001-Login-Valid login with correct credentials",
  {
    tag: ["@LoginPage", "@TC-001", "@Happy"],
  },
  async ({ page, loginpage }) => {
    await page.goto("./login");
    await loginpage.enterEmail("test@email.com");
    await loginpage.enterPassword("Test@1234");
    await loginpage.clickLoginButton();
    await expect(page).toHaveURL(
      "https://ecommercepractice.letskodeit.com/account/orders/",
    );
  },
);

test(
  "TC-002-Login-Login with incorrect password",
  {
    tag: ["@LoginPage", "@TC-002", "@Happy"],
  },
  async ({ page, loginpage }) => {
    await page.goto('./login');
    await loginpage.enterEmail("test@email.com");
    await loginpage.enterPassword("invalid Password"); //
    await loginpage.clickLoginButton();
    await expect(page).toHaveURL(
      "https://ecommercepractice.letskodeit.com/account/orders/",
    );
  },
);
