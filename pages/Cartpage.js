class Cart{
    constructor(page){
        this.cartLink= page.locator('[data-test="shopping-cart-badge"]')
        this.itemNames=page.locator('[data-test="inventory-item-name"]')
        this.cartItem=page.locator('[data-test="inventory-item"]')
        this.checkoutButton=page.locator('[data-test="checkout"]');
        this.firstNameInput=page.locator('[data-test="firstName"]');
        this.lastNameInput=page.locator('[data-test="lastName"]');
        this.postalcodeInput=page.locator('[data-test="postalCode"]')
        this.continueOverviewButton=page.locator('[data-test="continue"]')
        this.subtotal=page.locator('[data-test="subtotal-label"]')
        this.tax=page.locator('[data-test="tax-label"]')
        this.totalprice=page.locator('[data-test="total-label"]')
        this.finishButton=page.locator('[data-test="finish"]')
        this.getCompleteHeaderButton=page.locator('[data-test="complete-header"]')
    }

 async goToCart(){
        await this.cartLink.click();
    }

    async getAllCartNames(){
        return await this.itemNames.allTextContents();
    }
  
    async removeProduct(ProductName){
    const item = this.getCartItem(ProductName)
    await item.getByRole('button',{name: 'Remove'}).click();
    }

   getCartItem(ProductName){
     return this.cartItem.filter({hasText: ProductName})
    }

    async getCartItemCount(){
        return await this.cartItem.count();
    }

    async clickOnCheckout(){
    await this.checkoutButton.click();
    }

    async fillInformation(firstName,lastName,postCode){
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalcodeInput.fill(postCode);

    }

    async continueToOverview(){
      await this.continueOverviewButton.click()
    }

    async getsubtotal(){
    const text= await this.subtotal.innerText();
    return parseFloat(text.replace('Item total: $','').trim());
    }

    async getTax(){
    const text= await this.tax.innerText();
    return parseFloat(text.replace('Tax: $','').trim());
  
    }
    
    async getTotal(){
    const total = await this.totalprice.innerText();
    return parseFloat(total.replace('Total: $','').trim());
    }

    async clickFinishButton(){
    await this.finishButton.click()
    }

    
}


module.exports={Cart}