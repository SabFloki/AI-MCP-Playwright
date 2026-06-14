import { expect, Locator, Page } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutButton = page.locator('button:has-text("Checkout")').first();
    }

    async expectProductInCart(productName: string) {
        const product = this.page.getByText(productName, { exact: false }).first();
        await expect(product).toBeVisible();
    }

    async checkout() {
        await expect(this.checkoutButton).toBeVisible();
        await Promise.all([
            this.page.waitForLoadState('networkidle'),
            this.checkoutButton.click(),
        ]);
    }

    async expectProductInCheckout(productName: string) {
        const product = this.page.getByText(productName, { exact: false }).first();
        await expect(product).toBeVisible();
    }
}
