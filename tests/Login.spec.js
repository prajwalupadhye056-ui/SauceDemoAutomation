
//@ts-check
const{test, expect}  = require('@playwright/test');
const {LoginPage} = require('../pages/LoginPage');
const users = require('../data/users');
const constants = require('../data/constants');

/** @type {LoginPage} */

let loginPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
   
})

//test-case1 :Login scenario

test('user can login with valid credentials @smoke', async ({ page }) => {
    test.setTimeout(60_000);
    page.setDefaultTimeout(60_000);

    
    await loginPage.login(users.standard_user.username, users.standard_user.password);
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('.title')).toHaveText(constants.text.productTitle);

})