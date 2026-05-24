import { BasePage } from '@/pages/base.page';
import { Locator } from '@playwright/test';

export class AmazonPage extends BasePage {
    private logger = logger;
    private allureReporter = allureReporter;
    constructor(page) {
        super(page);
    }

    async fillSearchBar(value: string) {
    await this.page.getByRole('textbox', { name: 'Search' }).fill(value);
}

async clickSearchButton() {
    await this.page.getByRole('button', { name: 'Search' }).click();
}

async selectFirstNonSponsoredProduct() {
        this.logger.info('Selecting the first non-sponsored product');
        this.allureReporter.addStep('Selecting the first non-sponsored product');
    await this.page.locator('.s-result-item').first.click();
}

async addToCart() {
        this.logger.info('Adding product to cart');
        this.allureReporter.addStep('Adding product to cart');
    await this.page.getByRole('button', { name: 'Add to Cart' }).click();
}

async verifyCartContents(expectedProductName: string): Promise<void> {
        this.logger.info('Verifying cart contents');
        this.allureReporter.addStep('Verifying cart contents');
        const cartProductName = await this.page.getByRole('heading', { name: expectedProductName }).innerText();
        if (cartProductName !== expectedProductName) {
            throw new Error(`Expected product name: ${expectedProductName}, but found: ${cartProductName}`);
        }
    }
    await this.page.getByRole('link', { name: 'Cart' }).click();
}

async getCartProduct() {
    return this.page.getByRole('heading', { name: 'Wireless Mouse' });
}

async getCartQuantity() {
    return this.page.locator('.a-dropdown-prompt');
}
        await this.page.getByRole('button', { name: 'Continue shopping' }).click();
    }
}