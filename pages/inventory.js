class Inventory{

    constructor(page) {
        this.inventoryItems = page.locator('[data-test="inventory-item"]');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.sortDropdown = page.locator('[data-test="product_sort_container"]');
        this.ItemPrices= page.locator('[data-test="inventory-item-price"]');
        
}

getProductCart(productName)
{
    return this.inventoryItems.filter({ hasText: productName })
}
async addProdcutToCart(productName)
{
    const product =this.getProductCart(productName);
    await product.getByRole('button', { name: 'Add to cart' }).click();
}

async getCartCount()
{
const hasBadge= await this.cartBadge.count()
if(hasBadge ===0) return 0;
return parseInt(await this.cartBadge.textContent(),10);
}

async sortBy(optionValue)
{
    await this.sortDropdown.selectOption(optionValue);// this is select lohi
}

async getAllProductPrices()
{
    const priceText = await this.ItemPrices.allTextContents();
    return priceText.map((price) => parseFloat(price.replace('$', '')));
}


}
module.exports={Inventory};