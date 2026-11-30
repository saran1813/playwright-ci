// import {test, expect} from '@playwright/test';

// test('first test', async ({page})=>{
//     await page.goto('https://www.google.com');
//     //getbyrole
//     await page.getByRole('button',{name:'Login'});

//     //getbytext
//     await page.getByText('Products');

//     //getbylable
//     await page.getByLabel('Username').fill('admin');
//     //getByplaceholder
//     await page.getByPlaceholder('Password').fill('admin');
//     //getbytestid
//     await page.getByTestId('login-button').click();


//     await expect(page).toHaveTitle(/Google/);
// })

// import {test, expect} from '@playwright/test';

// test('locator demo',async({page})=>{

//     await page.goto('https://www.saucedemo.com/');
//     await page.getByLabel('Username').fill('standard_user');
//     await page.getByPlaceholder('Password').fill('secret_sauce');
//     await page.getByRole('button',{name:'Login'}).click();

//     await expect(page).toHaveURL(/inventory\.html/);
//     await expect(page.getByText('Products')).toBeVisible;

// });