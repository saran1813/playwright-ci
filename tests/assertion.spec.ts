import { test, expect } from '@playwright/test';

test('Verify SauceDemo login using assertions', async ({ page }) => {

    // Step 1: Open SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Verify login page title
    await expect(page).toHaveTitle(/Swag Labs/);

    // Step 3: Verify username field is visible
    await expect(page.locator('#user-name')).toBeVisible();

    // Step 4: Verify password field is visible
    await expect.soft(page.locator('#password')).toBeVisible();

    // Step 5: Verify Login button is enabled
    await expect(page.locator('#login-button')).toBeEnabled();

    // Step 6: Enter username
    await page.locator('#user-name').fill('standard_user');

    // Step 7: Verify username value
    await expect(page.locator('#user-name')).toHaveValue('standard_user');

    // Step 8: Enter password
    await page.locator('#password').fill('secret_sauce');

    // Step 9: Click Login
    await page.locator('#login-button').click();

    // Step 10: Verify inventory URL
    await expect(page).toHaveURL(/inventory\.html/);

    // Step 11: Verify Products heading
    await expect(page.locator('.title')).toHaveText('Products');

    // Step 12: Verify product count
    await expect(page.locator('.inventory_item')).toHaveCount(6);

    // Step 13: Verify first product name
    await expect(page.locator('.inventory_item_name').first()).toHaveText('Sauce Labs Backpack');
});