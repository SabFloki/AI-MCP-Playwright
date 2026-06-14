import { expect, Locator, Page } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly productCards: Locator;
    readonly cartLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productCards = page.locator('app-card, div.card, .product');
        this.cartLink = page.locator('button:has-text("Checkout"), a:has-text("Checkout"), a:has-text("Cart"), button:has-text("Cart")').first();
    }

    productCardWithName(productName: string): Locator {
        return this.productCards.filter({ hasText: productName }).first();
    }

    async waitForProductList() {
        await expect(this.productCards.first()).toBeVisible();
    }

    async expectProductVisible(productName: string) {
        const productCard = this.productCardWithName(productName);
        await expect(productCard).toBeVisible();
    }

    async addProductToCart(productName: string) {
        const targetCard = this.productCardWithName(productName);
        const addToCartButton = targetCard.getByRole('button', { name: /add to cart|add/i }).first();
        await expect(addToCartButton).toBeVisible();
        await addToCartButton.click();
    }

    async openCart() {
        await expect(this.cartLink).toBeVisible();
        await Promise.all([
            this.page.waitForLoadState('networkidle'),
            this.cartLink.click(),
        ]);
    }
}
