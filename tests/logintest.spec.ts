import { expect} from '@playwright/test';
import { Homepage } from '../pages/homepage';
import signindata from '../testdata/logindata.json';                     //signindate is object which is imported from logindata.json file
import { ScreenshotUtil } from '../utils/screenshot';
import { testData } from '../testdata/testdata';
import { test } from '../fixtures/pageobjectfixture';


test.describe('Login Tests', () => {
    test('@Smoke should login successfully with valid credentials', async ({ homepage }) => {
        
        await homepage.login();
        await ScreenshotUtil.capturescreenshot(homepage.getPage(), 'valid_credentials_login');  //homepage.getPage() returns page to take screenshot
        //await expect(homepage).toHaveURL(testData.URLs.InventoryPage);

    });

    test('@Regression should show error message with invalid credentials', async ({ homepage }) => {

        await homepage.invalidlogin();
        await homepage.expectErrorMessage(testData.errorBanner.invalidlogin);
        await ScreenshotUtil.capturescreenshot(homepage.getPage(), 'invalid_credentials_login');
    });

    test('should show error message with empty credentials', async ({ homepage }) => {
        
        await homepage.blanklogin();
        await homepage.expectErrorMessage(testData.errorBanner.blanklogin);
        await ScreenshotUtil.capturescreenshot(homepage.getPage(), 'empty_credentials_error');
    })

    
})