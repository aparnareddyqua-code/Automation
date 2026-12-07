const uiConstants = require('../test-data/uiConstants');
const productLocators = require('../locators/productLocators');

class ProductPage {
    constructor(page) {
        this.page = page;
        this.title = page.locator(productLocators.title);
        this.inventoryItems = page.locator(productLocators.inventoryItems);
        this.shoppingCart = page.locator(productLocators.shoppingCart);
        this.cartBadge = page.locator(productLocators.cartBadge);
        this.sortDropdown = page.locator(productLocators.sortDropdown);
        this.productPrices = page.locator(productLocators.productPrices);
    }

    async isLoaded() {
        await this.title.waitFor();
        return (await this.title.textContent()) === uiConstants.labels.productsTitle;
    }

    async addFirstProductToCart() {
        await this.inventoryItems.first()
            .getByRole(uiConstants.roles.button, { name: uiConstants.labels.addToCart }).click();
    }

    async removeFirstProductFromCart() {
        await this.inventoryItems.first()
            .getByRole(uiConstants.roles.button, { name: uiConstants.labels.removeFromCart }).click();
    }

    async sortByPriceLowToHigh() {
        await this.sortDropdown.selectOption(uiConstants.sortOptions.priceLowToHigh);
    }
}

module.exports = ProductPage;