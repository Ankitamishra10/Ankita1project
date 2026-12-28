import { test, expect } from '@playwright/test';
const{Loginpage}=require('../pages/loginpage');   //importing loginpage from pages folder
const users=require('../Data/users');
const constant = require('../Data/constant');

let loginPage;

test.beforeEach(async({page})=>{
loginPage= new Loginpage(page);
await loginPage.open();
})

  //Testcase 1-Login scenario kdfgi
test('swag-login', async ({ page }) => {
  
  await loginPage.login(users.standardUser.username,users.standardUser.password);
  await page.waitForTimeout(2000)
  await page.pause();

  await expect(page).toHaveURL(constant.urls.inventory)
  await page.waitForTimeout(2000)
  await expect(page.locator('.title')).toHaveText(constant.text.productTitle)
  

});

