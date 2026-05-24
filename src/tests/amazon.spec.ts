import { test, expect } from '@playwright/test';
import { AmazonPage } from '../pages/amazon.page';

let amazonPage: AmazonPage;

test.beforeEach(async ({ page }) => {
    amazonPage = new AmazonPage(page);
    await amazonPage.navigateTo('https://www.amazon.com');
});

test('Verify homepage loads successfully', async () => {
    await expect(page).toHaveURL('https://www.amazon.com');
});

// Test methods for Amazon functionality

    test('Search for a product', async () => {
        await amazonPage.fillSearchBar('Wireless Mouse');
        await amazonPage.clickSearchButton();
    });

    test('Select a product and add to cart', async () => {
        await amazonPage.selectFirstNonSponsoredProduct();
        await amazonPage.clickAddToCart();
    });

    test('Verify product in cart', async () => {
        await amazonPage.openCart();
        await expect(amazonPage.getCartProduct()).toHaveText('Wireless Mouse');
        await expect(amazonPage.getCartQuantity()).toHaveText('1');
    });

test('Search for Wireless Mouse', async () => {
    await amazonPage.fillSearchBar('Wireless Mouse');
    await amazonPage.clickSearchButton();
});

test('Select first non-sponsored product', async () => {
    await amazonPage.selectFirstNonSponsoredProduct();
});

test('Add product to cart', async () => {
    await amazonPage.clickAddToCart();
});

test('Verify product in cart', async () => {
    await amazonPage.openCart();
    await expect(amazonPage.getCartProduct()).toHaveText('Wireless Mouse');
    await expect(amazonPage.getCartQuantity()).toHaveText('1');
});
    await amazonPage.fillSearchBar('Wireless Mouse');
    await amazonPage.clickSearchButton();
});

test('Select first non-sponsored product', async () => {
    await amazonPage.selectFirstNonSponsoredProduct();
});

test('Add product to cart', async () => {
    await amazonPage.clickAddToCart();
});

test('Verify product in cart', async () => {
    await amazonPage.openCart();
    await expect(amazonPage.getCartProduct()).toHaveText('Wireless Mouse');
    await expect(amazonPage.getCartQuantity()).toHaveText('1');
});