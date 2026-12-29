import {expect} from '@playwright/test';
import { ProductPage } from '../pages/productpage';
import { Homepage } from '../pages/homepage';
import signindata from '../testdata/logindata.json';                     //signindate is object which is imported from logindata.json file
import { ScreenshotUtil } from '../utils/screenshot';
import { test } from '../fixtures/pageobjectfixture';

test.describe('Product Page Tests', () => {

    test('@Smoke should navigate to product page when product title is clicked', async ({ homepage, productpage }) => {
        
        //await page.goto('https://www.saucedemo.com/');
        //const homepage = new Homepage(page);
        await homepage.login();
        await productpage.expectLoaded();
        //const productPage = new ProductPage(page);
        await productpage.clickProductTitle();
        
        //await expect(productpage.page).toHaveURL(/inventory-item.html/);
        //await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');

    });

    test('@Regression should display 6 products on product page', async ({ homepage, productpage }) => {
        //await page.goto('https://www.saucedemo.com/');
        //const homepage = new Homepage(page);
        await homepage.login();

        //const productPage = new ProductPage(page);
        const products = await productpage.getProductTitleCount();
        await expect(products).toBe(6);
    });
});