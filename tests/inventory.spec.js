const {test,expect} = require('@playwright/test')
const {Loginpage}=require('../pages/loginpage')
const{Inventory}=require('../pages/inventory')
const constant=require('../Data/constant')
const users=require('../Data/users');


/** @Type {LoginPage} */
let loginPage


/** @Type {Inventory} */
let inventory

test.beforeEach(async({page})=>{

loginPage= new Loginpage(page)
inventory= new Inventory(page)
await loginPage.open();
await loginPage.login(users.standardUser.username,users.standardUser.password);


});

//test to find 2 items are in a cart krghieutgi iruguiurgyyfiy 
test('cart badge updates when adding products', async ({page})=>{
await inventory.addProductToCart(constant.text.sauceLabsBackPackText)
await inventory.addProductToCart(constant.text.sauceLabsBikeLightText)
 const cartCount =  await inventory.getCartCount();
 expect(cartCount).toBe(2);
})


//test to filter based on price
test('products can be sorted b price low to high',async({page})=>{
await inventory.sortBy(constant.sortOptions.priceLowtoHigh)
const prices=await inventory.getAllProductPrices();
const sortedprices=[...prices].sort((a,b)=>a-b)  //doubt--how this is written & meaning
expect(prices).toEqual(sortedprices);
})

