const { test, expect } = require('../fixtures/test');
const uiConstants = require('../test-data/uiConstants');

test.describe('Cart page', () => {
    test.beforeEach(async ({ loggedInProductPage }) => {
        await loggedInProductPage.addFirstProductToCart();
        await loggedInProductPage.shoppingCart.click();
    });

    // Verify cart page labels, product details, controls, and button styling.
    test('TC16 - Cart page displays item details and controls', async ({ cartPage }) => {
        const expectedItem = uiConstants.expected.cartItem;

        await expect(cartPage.title).toHaveText(uiConstants.labels.cartTitle);
        await expect(cartPage.quantityHeader).toHaveText(uiConstants.labels.cartQuantityHeader);
        await expect(cartPage.descriptionHeader)
            .toHaveText(uiConstants.labels.cartDescriptionHeader);
        await expect(cartPage.cartItems).toHaveCount(1);
        await expect(cartPage.itemQuantity).toHaveText(expectedItem.quantity);
        await expect(cartPage.itemName).toHaveText(expectedItem.name);
        await expect(cartPage.itemDescription).toHaveText(expectedItem.description);
        await expect(cartPage.itemPrice).toHaveText(expectedItem.price);
        await expect(cartPage.removeButtons).toBeVisible();
        await expect(cartPage.continueShoppingButton)
            .toHaveText(uiConstants.labels.continueShopping);
        await expect(cartPage.continueShoppingButton)
            .toHaveCSS('color', uiConstants.colors.continueShoppingText);
        await expect(cartPage.continueShoppingButton)
            .toHaveCSS('background-color', uiConstants.colors.continueShoppingBackground);
        await expect(cartPage.checkoutButton).toHaveText(uiConstants.labels.checkout);
        await expect(cartPage.checkoutButton)
            .toHaveCSS('color', uiConstants.colors.checkoutText);
        await expect(cartPage.checkoutButton)
            .toHaveCSS('background-color', uiConstants.colors.checkoutBackground);
    });

    // Verify removing an item clears the cart contents and badge.
    test('TC17 - Remove an item from the Cart page', async ({ cartPage }) => {
        await cartPage.removeFirstItem();

        await expect(cartPage.cartItems).toHaveCount(0);
        await expect(cartPage.removeButtons).toHaveCount(0);
        await expect(cartPage.cartBadge).toHaveCount(0);
    });

    // Verify Continue Shopping returns to Products and keeps the selected item.
    test('TC18 - Continue Shopping preserves Cart contents', async ({
        page,
        productPage,
        cartPage
    }) => {
        await cartPage.continueShopping();

        await expect(page).toHaveURL(uiConstants.urls.inventoryPattern);
        await expect(productPage.cartBadge).toHaveText('1');
    });

    // Verify Checkout opens the customer information step from the cart.
    test('TC19 - Checkout opens customer information from Cart', async ({ page, cartPage }) => {
        await cartPage.checkout();

        await expect(page).toHaveURL(uiConstants.urls.checkoutInfoPattern);
        await expect(page.getByText(uiConstants.labels.checkoutInfoTitle)).toBeVisible();
        await expect(page.getByPlaceholder('First Name')).toBeVisible();
        await expect(page.getByPlaceholder('Last Name')).toBeVisible();
        await expect(page.getByPlaceholder('Zip/Postal Code')).toBeVisible();
    });
});
