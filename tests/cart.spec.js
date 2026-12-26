const {test,expect} = require('@playwright/test')
const {Loginpage}=require('../pages/loginpage')
const{Inventory}=require('../pages/inventory')
const{Cart}= require('../pages/Cartpage')
const constant=require('../Data/constant')
const users = require('../Data/users')

/** @Type {LoginPage} */
let loginPage

/** @Type {Inventory} */
let inventory

/** @Type {Cart} */
let cart

test.beforeEach(async({page})=>{
loginPage= new Loginpage(page);
inventory= new Inventory(page);
cart = new Cart(page);
await loginPage.open();
await loginPage.login(users.standardUser.username,users.standardUser.password);

});

//Test1-Added products appear correctly in cart
test('TC1 added products appear correctly in cart',async({page})=>{
await inventory.addProductToCart(constant.text.sauceLabsBackPackText);
await inventory.addProductToCart(constant.text.sauceLabsBikeLightText);

await cart.goToCart();
//await expect(page).toHaveURL(constant.urls.cart)--why this is not working
await expect(page).toHaveURL(/\/cart\.html$/);
const itemNames= await cart.getAllCartNames();
expect(itemNames).toEqual([constant.text.sauceLabsBackPackText, constant.text.sauceLabsBikeLightText])
})

//Test 2-Product can be removed from cart
test('TC2 product can be removed from cart',async({page})=>{
await inventory.addProductToCart(constant.text.sauceLabsBackPackText);
await inventory.addProductToCart(constant.text.sauceLabsBikeLightText);
await cart.goToCart();
await cart.removeProduct(constant.text.sauceLabsBackPackText);
const count=await cart.getCartItemCount();
expect(count).toBe(1);

const remainingNames= await cart.getAllCartNames();
expect(remainingNames).toEqual([constant.text.sauceLabsBikeLightText]);
});

//Test 3- Add product to the cart & head to checkout
test('TC 3 add a product to cart & head to checkout',async({page})=>{
await inventory.addProductToCart(constant.text.sauceLabsBackPackText);
await inventory.addProductToCart(constant.text.sauceLabsBikeLightText);
await cart.goToCart();

await cart.clickOnCheckout();
await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
//await page.waitForTimeout(60000);
await cart.fillInformation(constant.checkoutdata.firstname,constant.checkoutdata.lastName,
constant.checkoutdata.postalcode);

await cart.continueToOverview();

//await expect(page).toHaveURL(constant.urls.checkout2url)
await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
const subtotal = await cart.getsubtotal();
const tax= await cart.getTax();
const total = await cart.getTotal();

expect(total).toBeCloseTo(subtotal+tax,2)
await cart.clickFinishButton();

await expect(page).toHaveURL(/\/checkout-complete\.html$/)
await expect(cart.getCompleteHeaderButton).toHaveText('Thank you for your order!')

})
