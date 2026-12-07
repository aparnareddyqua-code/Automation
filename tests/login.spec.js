const { test, expect } = require('../fixtures/test');
const testData = require('../test-data/testData');
const uiConstants = require('../test-data/uiConstants');

test.describe('Login page', () => {
    // Start each isolated login test on the login page.
    test.beforeEach(async ({ loginPage }) => {
        await loginPage.navigate();
    });

    // Verify valid credentials open the inventory page with its expected title.
    test('Verify Login', async ({ page, loginPage, productPage }) => {
        await test.step('Log in with valid credentials', async () => {
            await loginPage.login(testData.username, testData.password);
        });

        await test.step('Verify successful login', async () => {
            await expect(page).toHaveURL(uiConstants.urls.inventoryPattern);
            await expect(productPage.title).toHaveText(uiConstants.labels.productsTitle);
        });
    });

    // Verify login-page branding, controls, and demo credential guidance.
    test('Login page displays branding, form controls, and credential guidance', async ({ loginPage }) => {
        await expect(loginPage.logo).toHaveText(uiConstants.loginPage.logo);
        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
        await expect(loginPage.credentials).toContainText(uiConstants.loginPage.credentialsHeading);
        await expect(loginPage.credentials).toContainText(testData.username);
        await expect(loginPage.passwordInfo).toContainText(uiConstants.loginPage.passwordHeading);
        await expect(loginPage.passwordInfo).toContainText(testData.password);
    });

    // Verify login fields expose the expected labels, placeholders, and input types.
    test('Login form fields expose the expected labels and input types', async ({ loginPage }) => {
        await expect(loginPage.usernameInput).toHaveAttribute(
            'placeholder',
            uiConstants.loginPage.usernamePlaceholder
        );
        await expect(loginPage.usernameInput)
            .toHaveAttribute('aria-label', uiConstants.loginPage.usernameLabel);
        await expect(loginPage.usernameInput).toHaveAttribute('type', 'text');
        await expect(loginPage.passwordInput).toHaveAttribute(
            'placeholder',
            uiConstants.loginPage.passwordPlaceholder
        );
        await expect(loginPage.passwordInput)
            .toHaveAttribute('aria-label', uiConstants.loginPage.passwordLabel);
        await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    });

    // Verify keyboard focus moves from username to password to the login button.
    test('Login form supports keyboard navigation between controls', async ({ loginPage }) => {
        await loginPage.usernameInput.focus();
        await expect(loginPage.usernameInput).toBeFocused();

        await loginPage.usernameInput.press('Tab');
        await expect(loginPage.passwordInput).toBeFocused();

        await loginPage.passwordInput.press('Tab');
        await expect(loginPage.loginButton).toBeFocused();
    });

    // Verify the login button's text and background colors.
    test('Login button uses the expected colors', async ({ loginPage }) => {
        await expect(loginPage.loginButton).toHaveCSS(
            'color',
            uiConstants.colors.loginButtonText
        );
        await expect(loginPage.loginButton).toHaveCSS(
            'background-color',
            uiConstants.colors.loginButtonBackground
        );
    });

    // Verify username and password text and background colors.
    test('Login inputs use the expected text and background colors', async ({ loginPage }) => {
        for (const input of [loginPage.usernameInput, loginPage.passwordInput]) {
            await expect(input).toHaveCSS('color', uiConstants.colors.loginInputText);
            await expect(input)
                .toHaveCSS('background-color', uiConstants.colors.loginInputBackground);
        }
    });

    // Verify invalid credentials show the expected error and error colors.
    test('Login error uses the expected colors', async ({ loginPage }) => {
        await loginPage.login(testData.invalidUsername, testData.invalidPassword);

        await expect(loginPage.errorMessage).toHaveText(uiConstants.loginErrors.invalidCredentials);
        await expect(loginPage.errorMessage).toHaveCSS('color', uiConstants.colors.errorText);
        await expect(loginPage.errorContainer)
            .toHaveCSS('background-color', uiConstants.colors.errorBackground);
    });

    // Verify invalid credentials highlight both login input borders.
    test('Invalid credentials highlight login input borders', async ({ loginPage }) => {
        await loginPage.login(testData.invalidUsername, testData.invalidPassword);

        for (const input of [loginPage.usernameInput, loginPage.passwordInput]) {
            await expect(input)
                .toHaveCSS('border-bottom-color', uiConstants.colors.invalidInputBorder);
        }
    });

    // Reuse the login action and expected-error assertion for negative cases.
    async function expectLoginError(loginPage, username, password, expectedError) {
        await loginPage.login(username, password);
        await expect(loginPage.errorMessage).toHaveText(expectedError);
    }

    // Verify required-field validation and rejection of invalid or locked-out users.
    test.describe('Negative login cases', () => {
        // Verify submitting without a username shows the username-required message.
        test('requires a username', async ({ loginPage }) => {
            await expectLoginError(
                loginPage,
                '',
                testData.password,
                uiConstants.loginErrors.usernameRequired
            );
        });

        // Verify submitting without a password shows the password-required message.
        test('requires a password', async ({ loginPage }) => {
            await expectLoginError(
                loginPage,
                testData.username,
                '',
                uiConstants.loginErrors.passwordRequired
            );
        });

        // Verify an unknown username is rejected with the invalid-credentials message.
        test('rejects an invalid username', async ({ loginPage }) => {
            await expectLoginError(
                loginPage,
                testData.invalidUsername,
                testData.password,
                uiConstants.loginErrors.invalidCredentials
            );
        });

        // Verify an incorrect password is rejected with the invalid-credentials message.
        test('rejects an invalid password', async ({ loginPage }) => {
            await expectLoginError(
                loginPage,
                testData.username,
                testData.invalidPassword,
                uiConstants.loginErrors.invalidCredentials
            );
        });

        // Verify a locked-out user receives the lockout message.
        test('rejects a locked-out user', async ({ loginPage }) => {
            await expectLoginError(
                loginPage,
                testData.lockedOutUsername,
                testData.password,
                uiConstants.loginErrors.lockedOut
            );
        });
    });
});
