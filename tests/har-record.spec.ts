import {test,expect} from '@playwright/test';
test('har record demo',async({browser})=>{

    const context = await browser.newContext({

        recordHar:{
            path:"posts.har",
            content:'embed',
            mode:'full'
        }
    });

    try{
        const page = await context.newPage();

        await page.goto('https://jsonplaceholder.typicode.com/');

        const data = await page.evaluate(async()=>{
            const response = await fetch('/posts/1');

            return await response.json();
        })

        expect(data.id).toBe(1);
        expect(data.userId).toBe(1);
        
        console.log('recorded api data:',data);
    } finally{

        await context.close();
    }
});