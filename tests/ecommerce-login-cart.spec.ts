import { test } from '../fixtures/ecommerce-fixtures';

test.describe('E-commerce Login and Cart Tests', () => {
    test('Login with credentials and verify login success', async ({ loginPage, productsPage, ecommerceConfig }) => {
        const { loginUrl, password, productName, username } = ecommerceConfig;

        await loginPage.goto(loginUrl);
        await loginPage.login(username, password);
        await productsPage.waitForProductList();
        await productsPage.expectProductVisible(productName);
    });

    test('Login, add product to cart, and verify checkout', async ({ cartPage, checkoutPage, ecommerceConfig, loginPage, productsPage }) => {
        const { loginUrl, password, productName, username } = ecommerceConfig;

        await loginPage.goto(loginUrl);
        await loginPage.login(username, password);

        await productsPage.waitForProductList();
        await productsPage.expectProductVisible(productName);
        await productsPage.addProductToCart(productName);
        await productsPage.openCart();

        await cartPage.expectProductInCart(productName);
        await cartPage.checkout();

        await checkoutPage.waitForLocationPrompt();
        await checkoutPage.enterCountryCode('IND');
        await checkoutPage.selectCountry('India');
        await checkoutPage.agreeAndSubmit();
        await checkoutPage.expectSuccessNotification();
    });
});
