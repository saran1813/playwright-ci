import{test,expect} from '@playwright/test';

test("har replay demo",async({page})=>{
    await page.routeFromHAR('posts.har',{
        url:'**/posts/1',
        notFound:'abort'
    });
    
    await page.goto('https://jsonplaceholder.typicode.com/');

    const data = await page.evaluate(async()=>{
            const response = await fetch('/posts/1');

            return await response.json();
        });

        expect(data.id).toBe(1);
        expect(data.userId).toBe(1);
        
        console.log('HAR replayed api data:',data);
});