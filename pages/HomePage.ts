import {test, expect,Browser, Locator} from '@playwright/test';


export class HomePage {
    page: any;
    

      
    constructor(page:any) {
        this.page = page;
        }

    async navigate() {
        await this.page.goto('https://www.flipkart.com/');
        }

     async getTheTitle(): Promise<string | null>
{
    return  await this.page.locator('//span[contains(text(),"Login")]').textContent();

}
 async getTheTitle1():Promise<Locator>


{

    let name=this.page.locator('//span[contains(text(),"Login")]').innerText();
    console.log(name);

    return  await this.page.locator('//span[contains(text(),"Login")]');

    

}
    }