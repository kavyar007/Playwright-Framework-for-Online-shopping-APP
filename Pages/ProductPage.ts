import { Page } from "@playwright/test";
import { ProductPagelocators } from "../locators/ProductPagelocators";

export class ProductPage
{
    constructor (private page: Page)
    {

    }

    async logout ()
        {
            await this.page.click(ProductPagelocators.settingsIcon);
            await this.page.click(ProductPagelocators.Logoutlink)
            
 
        }
    async OpenAboutpage() 
    {
        await this.page.click(ProductPagelocators.settingsIcon);
        await this.page.click(ProductPagelocators.Aboutlink)
    }   
}   