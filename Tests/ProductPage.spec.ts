import { test, expect } from '@playwright/test'
import { BASE_URL, USERNAME, PASSWORD } from '../utils/envConfig'
import { ProductPage } from '../Pages/ProductPage'
import { LoginPage } from '../Pages/LoginPage'
import { Loginlocators } from '../locators/loginlocators'
import { ProductPagelocators } from '../locators/ProductPagelocators'

test.describe("product page validation", () => {

    let loginPage: LoginPage
    let productPage: ProductPage

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);

        await page.goto(BASE_URL);
        await loginPage.login(USERNAME, PASSWORD);
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    }
    )


    test("Validate logout functionality", async ({ page }) => {
        await productPage.logout();
        await expect(page.locator(Loginlocators.SubmitButton)).toBeVisible();


    }
    )

    test("validate About page functionality and back navigation", async ({ page }) => {

        await productPage.OpenAboutpage();
    
        await expect(page.locator(ProductPagelocators.tryitFree)).toBeVisible();
    })
})
