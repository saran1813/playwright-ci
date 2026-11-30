import {Page,Locator} from '@playwright/test';

export class HeaderComponent{
    readonly cartIcon:Locator;

    constructor(private page : Page){
        this.cartIcon = this.page.locator('.shopping_cart_link');
    }

    async openCart(){
        await this.cartIcon.click();
    }

    async verifyCartVisible(){
        await this.cartIcon.waitFor({state:'visible'})
    }
}