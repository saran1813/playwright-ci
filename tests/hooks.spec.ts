import { test, expect } from '@playwright/test';

test.beforeAll(async () => {

    console.log('Before All: Test suite started');

});

test.beforeEach(async ({ page }) => {

    console.log('Before Each: Opening website');

    await page.goto('https://www.saucedemo.com/');

});

test.afterEach(async () => {

    console.log('After Each: Test completed');

});

test.afterAll(async () => {

    console.log('After All: Test suite completed');

});

test('Verify login page', async ({ page }) => {

    await expect(page.locator('#user-name')).toBeVisible();

    console.log('Login page verified');

});

test('Verify login button', async ({ page }) => {

    await expect(page.locator('#login-button')).toBeVisible();

    console.log('Login button verified');

});
