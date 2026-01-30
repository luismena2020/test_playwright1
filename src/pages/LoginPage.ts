import { Page, expect } from '@playwright/test';

export class LoginPage {
  
 /*  private page: Page;
  private usernameInput;
  private passwordInput;
  private loginButton; */

 /*  usernameInput = this.page.locator('#user-name');
  passwordInput = this.page.locator('#password');
  loginButton = this.page.locator('#login-button');
 */
/* constructor(page: Page) {
    this.page = page;
 this.usernameInput = page.locator('#user-name');
  this.passwordInput = page.locator('#password');
  this.loginButton = page.locator('#login-button');
} */

   constructor(private page: Page) {}

  private usernameInput = this.page.locator('#user-name');
  private passwordInput = this.page.locator('#password');
  private loginButton = this.page.locator('#login-button');
  async navigate() {
    //await this.page.goto('/');
     await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async validateLoginSuccess() {
    await expect(this.page.locator('.inventory_list')).toBeVisible();
  }
}
