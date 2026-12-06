//@ts-check
const{test, expect}  = require('@playwright/test');
const {LoginPage} = require('../pages/LoginPage');
const{Inventory} = require('../pages/inventory');
const constants = require('../data/constants');
const users = require('../data/users');
const {Cart} = require('../pages/CartPage');

/** @type {LoginPage} */
let loginPage;

/** @type {Inventory} */
let inventory;

/** @type {Cart} */
let cart;

test.beforeEach(async({page})=>{
    loginPage = new LoginPage(page);
    inventory = new Inventory(page);
    cart = new Cart(page);
    await loginPage.open();
    await loginPage.login(users.standard_user.username,users.standard_user.password);
})

test('added products appear correctly in the cart', async({page})=>{
inventory.addProdcutToCart(constants.text.sauceLabsBackpackText);
inventory.addProdcutToCart(constants.text.sauceLabsBikeLightText);

await cart.goToCart();
await expect(page).toHaveURL(constants.urls.cart);
const itemNames = await cart.getAllCartNames(); 
expect(itemNames).toEqual([constants.text.sauceLabsBackpackText, constants.text.sauceLabsBikeLightText]);

})

test('product can be removed from the cart', async({page})=>{

inventory.addProdcutToCart(constants.text.sauceLabsBackpackText);
inventory.addProdcutToCart(constants.text.sauceLabsBikeLightText);
await cart.goToCart();

await cart.removeProduct(constants.text.sauceLabsBackpackText);
const count=await cart.getCartItemCount()

expect(count).toBe(1);

const remainingNames = await cart.getAllCartNames();
expect(remainingNames).toEqual(constants.text.sauceLabsBikeLightText);
})

test('Add a product to cart and head to checkout', async({page})=>{

inventory.addProdcutToCart(constants.text.sauceLabsBackpackText);
inventory.addProdcutToCart(constants.text.sauceLabsBikeLightText);
await cart.goToCart();

cart.clickOncheckout();
cart.fillInformation(constants.checkoutData.firstName,
    constants.checkoutData.lastName,constants.checkoutData.postalCode)

cart.continueToOverviewButton();

await expect(page).toHaveURL(constants.urls.checkout2url);

const subtotal = await cart.getSubtotal();
expect(subtotal).toContain('Subtotal: $29.99');

const tax = await cart.getTax();
expect(tax).toContain('Tax: $2.40');        

const total = await cart.getTotalPrice();
expect(total).toBeCloseTo(subtotal + tax, 2);

cart.clickFinishButton();

await expect(page).toHaveURL(constants.urls.thankyouPageUrl);
await expect(cart.getCompleteHeader()).toHaveText('Thank you for your order!');
})