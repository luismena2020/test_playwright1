import { Page, expect } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

  private addToCartButton = this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
  private cartBadge = this.page.locator('.shopping_cart_badge');
  private menuButton = this.page.locator('#react-burger-menu-btn');
  private logoutLink = this.page.locator('#logout_sidebar_link');

  async addProductToCart() {
    await this.addToCartButton.click();
  }

  async validateCartItems(count: string) {
    await expect(this.cartBadge).toHaveText(count);
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}
