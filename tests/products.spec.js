const { test, expect } = require('../fixtures/test');
const uiConstants = require('../test-data/uiConstants');

test.describe('Products page', () => {
    // Verify add/remove cart buttons render with the expected colors.
    test('Cart buttons use the expected colors', async ({ page, loggedInProductPage }) => {
        const addButton = loggedInProductPage.inventoryItems.first().getByRole(
            uiConstants.roles.button,
            { name: uiConstants.labels.addToCart }
        );

        await expect(addButton).toHaveCSS('color', uiConstants.colors.addToCartText);
        await expect(addButton)
            .toHaveCSS('background-color', uiConstants.colors.cartButtonBackground);
        await addButton.click();

        const removeButton = loggedInProductPage.inventoryItems.first().getByRole(
            uiConstants.roles.button,
            { name: uiConstants.labels.removeFromCart }
        );
        await page.mouse.move(0, 0);
        await expect(removeButton).toHaveCSS('color', uiConstants.colors.removeFromCartText);
        await expect(removeButton)
            .toHaveCSS('background-color', uiConstants.colors.cartButtonBackground);
    });

    // Verify inventory content, cart actions, and ascending price sorting.
    test('logs in and verifies product page actions', async ({ loggedInProductPage: productPage }) => {
        await test.step('Verify the products page', async () => {
            await expect(productPage.title).toHaveText(uiConstants.labels.productsTitle);
            await expect(await productPage.isLoaded()).toBe(true);
            await expect(productPage.inventoryItems.first()).toBeVisible();
            await expect(productPage.inventoryItems)
                .toHaveCount(uiConstants.expected.inventoryItemCount);
        });

        await test.step('Add the first product to the cart', async () => {
            await productPage.addFirstProductToCart();
            await expect(productPage.cartBadge).toHaveText('1');
            await expect(
                productPage.inventoryItems.first().getByRole(
                    uiConstants.roles.button,
                    { name: uiConstants.labels.removeFromCart }
                )
            ).toBeVisible();
        });

        await test.step('Remove the product from the cart', async () => {
            await productPage.removeFirstProductFromCart();
            await expect(productPage.cartBadge).toHaveCount(0);
            await expect(
                productPage.inventoryItems.first().getByRole(
                    uiConstants.roles.button,
                    { name: uiConstants.labels.addToCart }
                )
            ).toBeVisible();
        });

        await test.step('Sort products from low to high price', async () => {
            await productPage.sortByPriceLowToHigh();
            const prices = (await productPage.productPrices.allTextContents())
                .map((price) => Number(price.replace('$', '')));
            expect(prices).toEqual([...prices].sort((a, b) => a - b));
        });
    });
});
