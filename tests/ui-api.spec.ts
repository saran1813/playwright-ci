import {test,expect} from '@playwright/test';

test('ui+api testing demo',async({page,request})=>{

    const username = `user${Date.now()}`;
    console.log(username);
    const password = 'Test@12345';

    const apiResponse = await request.post('https://demoqa.com/Account/v1/User',
        {data:{userName:username,
            password:password}});
    expect(apiResponse.status()).toBe(201);
    const responseData = await apiResponse.json();
    console.log('response body;',responseData);
    console.log('Username:',responseData.username);
    console.log('User ID:',responseData.userID);

    await page.goto('https://demoqa.com/login');

    await page.locator('#userName').fill(username);
    await page.locator('#password').fill(password);

    await page.locator('#login').click();

    await expect(page).toHaveURL(/profile/);

    await expect(page.locator('#userName-value')).toHaveText(username);

    console.log('UI login successfull');
    console.log('UI + API integration test passed');

});