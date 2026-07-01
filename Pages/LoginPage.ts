import { Loginlocators } from "../locators/loginlocators";
import { Page } from "@playwright/test";

export class LoginPage
{
    constructor (private page:Page)
    {
        
    }
    async login (username :string, password: string)
    {
        await this.page.fill(Loginlocators.UserNameInput,username);
        await this.page.fill(Loginlocators.PasswordInput,password);
        await this.page.click(Loginlocators.SubmitButton)
    }
}