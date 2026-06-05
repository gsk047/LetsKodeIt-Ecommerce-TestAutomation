import { Page, Locator } from "@playwright/test";

export class LoginPage {
  private readonly page: Page;
  private readonly emailTextBox: Locator;
  private readonly passwordTextBox: Locator;
  private readonly loginButton: Locator;
  // private readonly forgotPasswordButton: Locator;
  // private readonly createAccountButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailTextBox = page.locator("#user-name");
    this.passwordTextBox = page.locator("#password");
    this.loginButton = page.locator('#login-button');
    // this.forgotPasswordButton = page.getByText(/forgot password/i);
    // this.createAccountButton = page.getByRole('button', { name: /create an account/i });
  }

  async enterEmail(email: string){
    await this.emailTextBox.fill(email);
  }

  async enterPassword(password: string){
    await this.passwordTextBox.fill(password);
  }

  async clickLoginButton(){
    await this.loginButton.click();
  }

  // async clickForgotPasswordButton(){
  //   await this.forgotPasswordButton.click();
  // }

  // async clickCreateAccountButton(){
  //   await this.createAccountButton.click();
  // }

}
