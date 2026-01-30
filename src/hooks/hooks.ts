import { Before, After } from '@cucumber/cucumber';
import { chromium } from '@playwright/test';
import { CustomWorld } from '../support/world';

Before(async function (this: CustomWorld) {
   this.browser = await chromium.launch({
    headless: false,
    slowMo: 1000   // 👈 800 ms entre cada acción
  });
  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
  
});

After(async function (this: CustomWorld) {
  await this.browser.close();
});
