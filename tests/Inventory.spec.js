//@ts-check
const{test, expect}  = require('@playwright/test');
const {LoginPage} = require('../pages/LoginPage');
const{Inventory} = require('../pages/inventory');
const constants = require('../data/constants');

/** @type {LoginPage} */
let loginPage;

/** @type {Inventory} */
let inventory;

test.beforeEach(async({page})=>{
    loginPage = new LoginPage(page);
    inventory = new Inventory(page);
    await loginPage.open();
})

test('cart badge updates when adding products', async({page})=>{
inventory.addProdcutToCart(constants.text.sauceLabsBackpackText);
inventory.addProdcutToCart(constants.text.sauceLabsBikeLightText);
const cartCount=await inventory.getCartCount
expect(cartCount).toBe(2);

})

test('products can be sorted by price low to high', async({page})=>{
     inventory.sortBy(constants.sortOptions.priceLowtoHigh);//this will click on sort option
     const prices= await inventory.getAllProductPrices();
    const sortedPrices= [...prices].sort((a,b)=>a-b);
    expect(prices).toEqual(sortedPrices);

})