import {test, expect } from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage'
import { BASE_URL, USERNAME, PASSWORD } from '../utils/envConfig'


test('login to web page with valid cred', async ({ page }) =>
     {
        const loginPage = new LoginPage(page)
       
    await page.goto(BASE_URL);
    await loginPage.login(USERNAME,PASSWORD);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
   
   })

   