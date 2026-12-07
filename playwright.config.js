const { defineConfig } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const slowMo = Number(process.env.PW_SLOW_MO || 0);
const reportRoot = path.join(__dirname, 'playwright-reports');
const isTestRun = process.argv.some((argument) => argument === 'test')
    && !process.argv.includes('--list')
    && !process.argv.includes('--help');

let reportFolder = 'playwright-report';
let htmlReportFolder = reportFolder;
let outputFolder = 'test-results';

if (isTestRun) {
    const reportPattern = /^run-\d{8}T\d{9}Z-\d+$/;
    const previousRuns = fs.existsSync(reportRoot)
        ? fs.readdirSync(reportRoot, { withFileTypes: true })
            .filter((entry) => entry.isDirectory() && reportPattern.test(entry.name))
            .map((entry) => entry.name)
            .sort()
            .reverse()
        : [];

    for (const oldRun of previousRuns.slice(9)) {
        fs.rmSync(path.join(reportRoot, oldRun), { recursive: true, force: true });
    }

    const runId = new Date().toISOString().replace(/[-:.]/g, '') + '-' + process.pid;
    reportFolder = path.join(reportRoot, `run-${runId}`);
    htmlReportFolder = path.join(reportFolder, 'report');
    outputFolder = path.join(reportFolder, 'test-results');
    process.env.PW_REPORT_FOLDER = reportFolder;
}

module.exports = defineConfig({
    testDir: './tests',
    workers: 1,
    retries: process.env.CI ? 1 : 0,
    timeout: 30_000,
    expect: {
        timeout: 5_000
    },
    outputDir: outputFolder,
    reporter: [['html', { outputFolder: htmlReportFolder, open: 'never' }]],
    use: {
        baseURL: process.env.BASE_URL || 'https://www.saucedemo.com',
        browserName: 'chromium',
        launchOptions: { slowMo },
        video: 'on',
        trace: 'retain-on-failure'
    }
});
