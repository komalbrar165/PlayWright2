import {test as base , Page} from '@playwright/test'
import signindata from '../testdata/logindata.json';                     

type MyFixture = 
{
   loggedinpage: Page;
}

//test-playwright test runner/fixture, 
export const test = base.extend<MyFixture>({                                   // this test is a custom fixture

    loggedinpage: async({page}, use)=>{
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill(signindata.validuser.username);
        await page.locator('#password').fill(signindata.validuser.password);
        await page.locator('#login-button').click();
        await use(page);
    }

});
