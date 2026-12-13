import {test, expect} from '@playwright/test';
import { ProductPage } from '../pages/productpage';
import { Homepage } from '../pages/homepage';
import signindata from '../testdata/logindata.json';                     //signindate is object which is imported from logindata.json file
import { ScreenshotUtil } from '../utils/screenshot';

test.describe('Product Page Tests', () => {

    test('@Smoke should navigate to product page when product title is clicked', async ({ page }) => {
        
        await page.goto('https://www.saucedemo.com/');
        const homepage = new Homepage(page);
        await homepage.login('standard_user', 'secret_sauce');
        const productPage = new ProductPage(page);
        await productPage.clickProductTitle();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');
    });

    test('@Regression should display 6 products on product page', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        const homepage = new Homepage(page);
        await homepage.login('standard_user', 'secret_sauce');

        const productPage = new ProductPage(page);
        const products = await productPage.getProductTitleCount();
        await expect(products).toBe(6);
    });
});