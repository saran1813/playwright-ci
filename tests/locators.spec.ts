// import { test, expect } from '@playwright/test';

// test('Login using CSS selectors', async ({ page }) => {

//     // Step 1: Open SauceDemo
//     await page.goto('https://www.saucedemo.com/');

//     // Step 2: Enter username using CSS ID selector
//     await page.locator('//input[@id="user-name"]').fill('standard_user');

//     // Step 3: Enter password using CSS ID selector
//     await page.locator('#password').fill('secret_sauce');

//     // Step 4: Click login using CSS ID selector
//     await page.locator('#login-button').click();

//     // Step 5: Verify inventory page URL
//     await expect(page).toHaveURL(/inventory\.html/);

//     // Step 6: Locate Products heading using CSS
//     await expect(
//         page.locator('.title')
//     ).toHaveText('Products');

//     // Step 7: Count all product containers
//     const products = page.locator('.inventory_item');

//     console.log('Total products:', await products.count());

//     // Step 8: Verify first product name
//     const firstProduct = page.locator('[data-test="inventory-item-name"]').first();

//     console.log('First product:',await firstProduct.textContent());



// });


import { test, expect } from '@playwright/test';

test('Login using XPath selectors', async ({ page }) => {

    // Step 1: Open SauceDemo
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Enter username using XPath
    await page.locator("//input[@id='user-name']").fill('standard_user');

    // Step 3: Enter password using XPath
    await page.locator("//input[@id='password']").fill('secret_sauce');

    // Step 4: Click login using XPath
    await page.locator("//input[@id='login-button']").click();

    await page.screenshot({path:'screenshots/login-page.png',fullPage:true});

    // Step 5: Verify inventory URL
    // await expect(page).toHaveURL(/inventory\.html/);

    // // Step 6: Verify Products heading using XPath text
    // await expect(page.locator("//span[text()='Products']")).toBeVisible();

    // // Step 7: Find products using XPath contains()
    // const products = page.locator("xpath=//div[@class='inventory_item'");

    // console.log('Total products:', await products.count());

    // // Step 8: Get first product name using XPath
    // const firstProduct = page.locator("xpath=(//div[@class='inventory_item_name'])[1]");

    // console.log('First product:',await firstProduct.textContent());

    //hover action
    // await page.locator('#menu').hover();

    // //keyboard actions
    // await page.locator('#search').press('Enter');

    // await page.locator('#search').pressSequentially('playwright');

    // await page.keyboard.press('Control+A');
    //  await page.keyboard.press('Backspace');

    //mouse actions
    // await page.mouse.move(200,300);
    // await page.mouse.click(200,300);
    // await page.mouse.wheel(0,500);

    //drag and drop
    // await page.locator('#source').dragTo(page.locator('#target'));
});