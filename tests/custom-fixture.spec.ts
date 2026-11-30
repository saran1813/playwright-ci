import { test, expect } from '../fixtures/testFixtures';

test('Verify username field using custom fixture', async ({ page, saucedemoPage }) => {

    await expect(page.locator('#user-name')).toBeVisible();

    console.log('Username field is visible')

});

test('Verify login button using custom fixture', async ({ page, saucedemoPage }) => {

    await expect(page.locator('#login-button')).toBeVisible();

    console.log('Login button is visible');

});