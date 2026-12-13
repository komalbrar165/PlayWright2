import { expect} from '@playwright/test';
import { Homepage } from '../pages/homepage';
import signindata from '../testdata/logindata.json';                     //signindate is object which is imported from logindata.json file
import { ScreenshotUtil } from '../utils/screenshot';
import { test } from '../fixtures/loginfixture';


test.describe('Login Tests', () => {
    test('@Smoke should login successfully with valid credentials', async ({ loggedinpage }) => {
        
        await ScreenshotUtil.capturescreenshot(loggedinpage, 'valid_credentials_login');
        await expect(loggedinpage).toHaveURL('https://www.saucedemo.com/inventory.html');

    });

    test('@Regression should show error message with invalid credentials', async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');
        const homepage = new Homepage(page);
        await homepage.login(signindata.invaliduser.username, signindata.invaliduser.password);
        await expect(page.locator('[data-test="error"]')).toBeVisible();
    });

    test('should show error message with empty credentials', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        const homepage = new Homepage(page);
        await homepage.login('', '');
        await expect(page.locator('[data-test="error"]')).toBeVisible();
        await ScreenshotUtil.capturescreenshot(page, 'empty_credentials_error');
    })

})