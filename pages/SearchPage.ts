import { type Locator, type Page } from '@playwright/test';

export class SearchPage {
    readonly searchInput: Locator;

    constructor(private readonly page: Page) {
        this.searchInput = page.locator('#twotabsearchtextbox');
    }

    async navigate(url:string): Promise<void> {
        await this.page.goto(url);
    }

    async enterValue(searchTerm: string): Promise<void> {
        await this.searchInput.fill(searchTerm);
        await this.page.keyboard.press('Enter');
    }
    async findTheCountOFRow():Promise<void>{

       const rowNum= await this.page.getByRole('listitem').count();
       console.log(`first page count ${rowNum}`);

    }
     async clickfirstRow():Promise<void>{

       const productTitleLocator = this.page.locator("a.a-link-normal h2 span").first(); // This is a locator object
const productTitle = await productTitleLocator.textContent(); // This is the string

console.log(`first page count ${productTitleLocator}`); 
    }
}