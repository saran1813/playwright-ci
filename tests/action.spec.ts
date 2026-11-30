// import { test, expect } from '@playwright/test';

// test('Drag and Drop elements', async ({ page }) => {

//     // Step 1: Open drag and drop demo
//     await page.goto('https://the-internet.herokuapp.com/drag_and_drop');

//     // Step 2: Identify source and destination
//     const source = page.locator('#column-a');
//     const target = page.locator('#column-b');

//     // Step 3: Verify initial positions
//     await expect(source).toContainText('A');
//     await expect(target).toContainText('B');

//     // Step 4: Drag A and drop it onto B
//     await source.dragTo(target);

//     // Step 5: Verify the result
//     await expect(source).toContainText('B');
//     await expect(target).toContainText('A');

// });

// import { test, expect } from '@playwright/test';

// test('Practice Click and Fill', async ({ page }) => {

//     // Open SauceDemo
//     await page.goto('https://www.saucedemo.com/');

//     // Fill username
//     await page.locator('#user-name').fill('standard_user');

//     // Fill password
//     await page.locator('#password').fill('secret_sauce');

//     // Click Login button
//     await page.locator('#login-button').click();

//     // Verify successful login
//     await expect(page).toHaveURL(/inventory\.html/);

//     // Verify Products heading
//     await expect(page.locator('.title')).toHaveText('Products');

//     // Click Add to Cart for Backpack
//     const backpack = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light'});

//     await backpack.locator('button').click();

//     // Verify product added
//     await expect(backpack.locator('button')).toHaveText('Remove');

// });


// import { test, expect } from '@playwright/test';

// test('Practice Mouse Hover', async ({ page }) => {

//     // Open hover demo
//     await page.goto('https://the-internet.herokuapp.com/hovers');

//     // Identify first profile
//     const firstProfile = page.locator('.figure').first();

//     // Hover over first profile image
//     await firstProfile.locator('img').hover();

//     // Verify hidden profile information appears
//     await expect(firstProfile.locator('.figcaption')).toBeVisible();

//     // Verify profile name
//     await expect(firstProfile.locator('h5')).toHaveText('name: user1');

// });


// import { test, expect } from '@playwright/test';

// test('Practice Keyboard Actions', async ({ page }) => {

//     // Open SauceDemo
//     await page.goto('https://www.saucedemo.com/');

//     // Enter username
//     await page.locator('#user-name').fill('standard_user');

//     // Enter password
//     await page.locator('#password').fill('secret_sauce');

//     // Press Enter to login
//     await page.locator('#login-button').press('Enter');

//     // Verify login
//     await expect(page).toHaveURL(/inventory\.html/);

//     // Locate search-independent product sorting dropdown
//     const sorting = page.locator('.product_sort_container');

//     // Focus the dropdown
//     await sorting.focus();

//     // Select the next option using keyboard
//     await sorting.press('ArrowDown');
//     await sorting.press('ArrowDown');

//     // Confirm selected value
//     console.log('Selected sorting:', await sorting.inputValue());

//     // Press Enter
//     await sorting.press('Enter');

// });