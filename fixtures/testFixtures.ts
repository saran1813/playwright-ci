import {test as base,expect} from '@playwright/test';

 type MyFixtures ={
    saucedemoPage:void;
 };

 export const test = base.extend<MyFixtures>({
    saucedemoPage:async({page},use)=>{

        await page.goto('https://www.saucedemo.com/');

        await use();

        console.log('saucedemo test finished')
    }
 });

 export{expect};