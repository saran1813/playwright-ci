// // import { test, expect } from '@playwright/test';

// // test('Mock a product API response', async ({ page }) => {

// //     // Step 1: Open the API website
// //     await page.goto('https://jsonplaceholder.typicode.com/');

// //     // Step 2: Intercept the API request
// //     await page.route('**/posts/1', async (route) => {

// //         // Step 3: Give our own response
// //         await route.fulfill({

// //             status: 200,

// //             contentType: 'application/json',

// //             body: JSON.stringify({

// //                 id: 1,
// //                 title: 'My Mocked Product',
// //                 price: 50000

// //             })

// //         });

// //     });

// //     // Step 4: Send a request from the browser
// //     const data = await page.evaluate(async () => {

// //         const response = await fetch('/posts/1');

// //         return await response.json();

// //     });

// //     // Step 5: Verify the mocked response
// //     expect(data.title).toBe('My Mocked Product');

// //     expect(data.price).toBe(50000);

// //     console.log(data);

// // });



// import { test, expect } from '@playwright/test';

// test('route.continue() demo', async ({ page }) => {

//     // Step 1: Open the API website
//     await page.goto('https://jsonplaceholder.typicode.com/');

//     // Step 2: Intercept the API request
//     await page.route('**/posts/1', async (route) => {

//         // Step 3: Get request information
//         console.log('Request URL:', route.request().url());

//         console.log('Request Method:', route.request().method());

//         // Step 4: Allow the actual request to continue
//         await route.continue();

//     });

//     // Step 5: Send a request from the browser
//     const data = await page.evaluate(async () => {

//         const response = await fetch('/posts/1');

//         return await response.json();

//     });

//     // Step 6: Verify the actual API response
//     expect(data.id).toBe(1);

//     expect(data.userId).toBe(1);

//     expect(data.title).toBe(
//         'sunt aut facere repellat provident occaecati excepturi optio reprehenderit'
//     );

//     expect(data.body).toBe('quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto');

//     // Step 7: Display the response
//     console.log('Actual API Response:', data);

// });

// import { test, expect } from '@playwright/test';

// test('route.abort() demo', async ({ page }) => {

//     // Step 1: Open the API website
//     await page.goto('https://jsonplaceholder.typicode.com/');

//     // Step 2: Intercept the API request
//     await page.route('**/posts/1', async (route) => {

//         // Step 3: Get request information
//         console.log('Request URL:', route.request().url());

//         console.log('Request Method:', route.request().method());

//         // Step 4: Block the actual request
//         await route.abort();

//         console.log('Request successfully blocked');

//     });

//     // Step 5: Send a request from the browser
//     const result = await page.evaluate(async () => {

//         try {

//             const response = await fetch('/posts/1');

//             return {
//                 success: true,
//                 status: response.status
//             };

//         } catch (error) {

//             return {
//                 success: false,
//                 message: error instanceof Error? error.message: String(error)
//             };

//         }

//     });

//     // Step 6: Verify that the request was blocked
//     expect(result.success).toBe(false);

//     // Step 7: Display the result
//     console.log('Fetch Result:', result);

// });
