import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CustomWorld } from '../support/world';

Given('el usuario accede a la aplicación', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.navigate();
});

When('inicia sesión con credenciales válidas', async function (this: CustomWorld) {
  const loginPage = new LoginPage(this.page);
  await loginPage.login('standard_user', 'secret_sauce');
  await loginPage.validateLoginSuccess();
});

When('agrega un producto al carrito', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page);
  await productsPage.addProductToCart();
});

Then('el carrito muestra 1 item', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page);
  await productsPage.validateCartItems('1');
});

Then('cierra sesión', async function (this: CustomWorld) {
  const productsPage = new ProductsPage(this.page);
  await productsPage.logout();
});
