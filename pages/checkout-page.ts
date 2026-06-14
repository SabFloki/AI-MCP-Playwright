import { expect, Locator, Page } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;
    readonly locationPrompt: Locator;
    readonly purchaseButton: Locator;
    readonly countryInput: Locator;
    readonly agreeCheckbox: Locator;
    readonly agreeCheckboxLabel: Locator;
    readonly successNotification: Locator;

    constructor(page: Page) {
        this.page = page;
        this.locationPrompt = page.getByText('Please choose your delivery location', { exact: false }).first();
        this.purchaseButton = page.locator(
            'input[type="submit"]'
        );
        this.countryInput = page.locator(
            'input[placeholder*="Country"], input[placeholder*="country"], ' +
            'input[name*="country"], input[id*="country"], ' +
            'input[placeholder*="Location"], input[name*="location"], input[id*="location"]'
        ).first();
        this.agreeCheckbox = page.locator('input[type="checkbox"]');
        this.agreeCheckboxLabel = page.locator('label:has(input[type="checkbox"])').first();
        this.successNotification = page.locator(
            'div.alert-success'
        );
    }

    async waitForLocationPrompt() {
        await expect(this.locationPrompt).toBeVisible();
    }

    async clickPurchase() {
        await expect(this.purchaseButton).toBeVisible();
        await this.purchaseButton.click();
    }

    async enterCountryCode(countryCode: string) {
        await expect(this.countryInput).toBeVisible();
        await this.countryInput.pressSequentially(countryCode);
    }

    async selectCountry(countryName: string) {
        const option = this.page.getByText(countryName, {
            exact: false
        }).first();
        await expect(option).toBeVisible({ timeout: 10000 });
        await option.click();
    }

    async agreeAndSubmit() {
        await expect(this.purchaseButton).toBeVisible();
        await Promise.all([
            this.page.waitForLoadState('networkidle'),
            this.purchaseButton.click(),
        ]);
    }

    async expectSuccessNotification() {
        await expect(this.successNotification).toBeVisible();
    }
}
