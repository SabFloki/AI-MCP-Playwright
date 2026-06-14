import { expect, Page } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput;
    readonly passwordInput;
    readonly termsCheckbox;
    readonly signInButton;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.termsCheckbox = page.locator('input[type="checkbox"]').first();
        this.signInButton = page.locator('#signInBtn');
    }

    async goto(loginUrl: string) {
        await this.page.goto(loginUrl);
        await expect(this.usernameInput).toBeVisible();
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        if (await this.termsCheckbox.isVisible()) {
            await this.termsCheckbox.check();
        }
        await Promise.all([
            this.page.waitForLoadState('networkidle'),
            this.signInButton.click(),
        ]);
    }
}
