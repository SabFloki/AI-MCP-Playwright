import { test as base, expect } from '@playwright/test';
import { EcommerceConfig, ecommerceConfig } from '../utils/config';
import { CartPage } from '../pages/cart-page';
import { CheckoutPage } from '../pages/checkout-page';
import { LoginPage } from '../pages/login-page';
import { ProductsPage } from '../pages/products-page';

type EcommerceFixtures = {
    ecommerceConfig: EcommerceConfig;
    loginPage: LoginPage;
    productsPage: ProductsPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
};

export const test = base.extend<EcommerceFixtures>({
    ecommerceConfig: async ({ }, use) => {
        await use(ecommerceConfig);
    },

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    productsPage: async ({ page }, use) => {
        await use(new ProductsPage(page));
    },

    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },

    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    },
});

export { expect };
