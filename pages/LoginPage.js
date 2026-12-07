const uiConstants = require('../utils/uiConstants');
const loginLocators = require('../locators/loginLocators');

class LoginPage {
    constructor(page) {
        this.page = page;
        this.logo = page.locator(loginLocators.logo);
        this.usernameInput = page.locator(loginLocators.usernameInput);
        this.passwordInput = page.locator(loginLocators.passwordInput);
        this.loginButton = page.locator(loginLocators.loginButton);
        this.credentials = page.locator(loginLocators.credentials);
        this.passwordInfo = page.locator(loginLocators.passwordInfo);
        this.errorMessage = page.locator(loginLocators.errorMessage);
        this.errorContainer = page.locator(loginLocators.errorContainer);
    }

    async navigate() {
        await this.page.goto(uiConstants.urls.base);
    }

    async login(user, pass) {
        await this.usernameInput.fill(user);
        await this.passwordInput.fill(pass);
        await this.loginButton.click();
    }
}

module.exports = LoginPage;