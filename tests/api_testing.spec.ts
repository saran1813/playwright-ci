import { test, expect } from '@playwright/test';

const baseURL = 'https://jsonplaceholder.typicode.com';

test('GET - Retrieve a post', async ({ request }) => {

    const response = await request.get(`${baseURL}/posts/1`);

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.id).toBe(1);

    console.log('GET successful');

});

test('POST - Create a post', async ({ request }) => {

    const response = await request.post(`${baseURL}/posts`, {

        data: {
            title: 'My First API Test',
            body: 'Learning Playwright API Testing',
            userId: 1
        }

    });

    expect(response.status()).toBe(201);

    const data = await response.json();

    expect(data.title).toBe('My First API Test');

    console.log('POST successful');

});

test('PUT - Update a post', async ({ request }) => {

    const response = await request.put(`${baseURL}/posts/1`, {

        data: {
            id: 1,
            title: 'Updated API Test',
            body: 'Learning PUT request',
            userId: 1
        }

    });

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.title).toBe('Updated API Test');

    console.log('PUT successful');

});

test('DELETE - Delete a post', async ({ request }) => {

    const response = await request.delete(`${baseURL}/posts/1`);

    expect(response.status()).toBe(200);

    console.log('DELETE successful');

});
