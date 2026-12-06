class Cart{

    constructor(page) {
        this.cartLink=page.locator('[data-test="shopping_cart_badge"]');
        this.itemNames=page.locator('["data-test="inventory-item-name"]');
        this.cartItem=page.locator('[data-test="inventory-item-name"]');
        this.checkoutButton=page.locator('[data-test="checkout"]');
        this.firstInputName=page.locator('[data-test="firstName"]');
        this.lastInputName=page.locator('[data-test="lastName"]');
        this.postalInputCode=page.locator('[data-test="postalCode"]'); 
        this.continueToOverviewButton=page.locator('[data-test="continue"]');
        this.subtotal=page.locator('[data-test="subtotal-label"]');
        this.tax=page.locator('[data-test="tax-label"]');
        this.totalprice=page.locator('[data-test="total-label"]');
        this.finishButton=page.locator('[data-test="finish"]');
        this.getCompleteHeader=page.locator('[data-test="complete-header"]');
  
    
    }
     
    async goToCart()
    {
        await this.cartLink.click()
    }

    async getAllCartNames()
    {
        return await this.itemNames.allTextContents();
    }

    async removeProduct(productName)
    {
       const item=this.getCartItem(productName)
       await item.getByRole('button', {name:'Remove'}).click();
    }

    getCartItem(productName)
    {
        return this.cartItem.filter({hasText:productName});
    }

    async getCartItemCount()
    {
        return this.cartItem.count();
    }

    async clickOncheckout()
    {
    await this.checkoutButton.click();
    }

    async fillInformation(firstName,lastName,postalCode)
    {
        await this.firstInputName.fill(firstName);
        await this.lastInputName.fill(lastName);
        await this.postalInputCode.fill(postalCode);
    }

    async continueToOverview()
{
this.continueToOverviewButton.click();
}

async getSubtotal()
{
const text=await this.subtotal.textContent();
return parseFloat(text.replace('Item total: $',''));
}

async getTax()
{   
const text=await this.tax.textContent();
return parseFloat(text.replace('Tax: $',''));
}

async getTotalPrice()
{
const total=await this.totalprice.textContent();
return parseFloat(total.replace('Total: $',''));
}

async clickFinishButton()
{
    await this.finishButton.click();
}


}

module.exports={Cart};