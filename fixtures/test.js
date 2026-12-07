const { test: base, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const LoginPage = require('../pages/LoginPage');
const ProductPage = require('../pages/ProductPage');
const CartPage = require('../pages/CartPage');
const testData = require('../test-data/testData');

const test = base.extend({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    productPage: async ({ page }, use) => {
        await use(new ProductPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
    loggedInProductPage: async ({ loginPage, productPage }, use) => {
        await loginPage.navigate();
        await loginPage.login(testData.username, testData.password);
        await use(productPage);
    },
    screenshotAfterTest: [async ({ page }, use, testInfo) => {
        await use();

        const reportFolder = process.env.PW_REPORT_FOLDER;
        if (!reportFolder) {
            throw new Error('PW_REPORT_FOLDER is not configured for this test run.');
        }

        const screenshotsFolder = path.join(reportFolder, 'screenshots');
        fs.mkdirSync(screenshotsFolder, { recursive: true });

        const testName = `${path.basename(testInfo.file, path.extname(testInfo.file))}-${testInfo.titlePath.join('-')}`
            .replace(/[^a-zA-Z0-9_-]/g, '_');
        const screenshotPath = path.join(
            screenshotsFolder,
            `${testName}-retry-${testInfo.retry}.png`
        );

        await page.screenshot({ path: screenshotPath, fullPage: true });
        await testInfo.attach('screenshot', {
            path: screenshotPath,
            contentType: 'image/png'
        });
    }, { auto: true }]
});

module.exports = { test, expect };
