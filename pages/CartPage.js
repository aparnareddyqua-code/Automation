const cartLocators = require('../locators/cartLocators');

class CartPage {
    constructor(page) {
        this.page = page;
        this.title = page.locator(cartLocators.title);
        this.cartItems = page.locator(cartLocators.cartItems);
        this.quantityHeader = page.locator(cartLocators.quantityHeader);
        this.descriptionHeader = page.locator(cartLocators.descriptionHeader);
        this.itemQuantity = page.locator(cartLocators.itemQuantity);
        this.itemName = page.locator(cartLocators.itemName);
        this.itemDescription = page.locator(cartLocators.itemDescription);
        this.itemPrice = page.locator(cartLocators.itemPrice);
        this.removeButtons = page.locator(cartLocators.removeButtons);
        this.cartBadge = page.locator(cartLocators.cartBadge);
        this.continueShoppingButton = page.locator(cartLocators.continueShoppingButton);
        this.checkoutButton = page.locator(cartLocators.checkoutButton);
    }

    // Remove the first product displayed in the cart.
    async removeFirstItem() {
        await this.removeButtons.first().click();
    }

    // Return to the inventory while retaining the cart contents.
    async continueShopping() {
        await this.continueShoppingButton.click();
    }

    // Open the checkout information step from the cart.
    async checkout() {
        await this.checkoutButton.click();
    }
}

module.exports = CartPage;
