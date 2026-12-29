import { Locator,Page, expect } from "@playwright/test";
import { BasePage } from "../base/basepage";
import signindata from '../testdata/logindata.json';

export class Homepage extends BasePage {

    //page: Page;
    usernamefield: Locator;
    passwordfield: Locator;
    loginbutton: Locator;
    errorBanner: Locator;

    constructor(page: Page) {
        super(page);
        //this.page = page;
        this.usernamefield = page.locator('#user-name');
        this.passwordfield = page.locator('#password');
        this.loginbutton = page.locator('#login-button');
        this.errorBanner = page.locator('[data-test="error"]');
    }

    async login() {
        await this.navigateTo();
        await this.fillInput(this.usernamefield, signindata.validuser.username);
        await this.fillInput(this.passwordfield, signindata.validuser.password);
        await this.clickElement(this.loginbutton);
        //await this.usernamefield.fill(username);
        //await this.passwordfield.fill(password);
        //await this.loginbutton.click();
    }

    async invalidlogin() {
    
        await this.navigateTo();
        await this.fillInput(this.usernamefield, signindata.invaliduser.username);
        await this.fillInput(this.passwordfield, signindata.invaliduser.password);
        await this.clickElement(this.loginbutton);

    }

    async blanklogin() {

        await this.navigateTo();
        await this.fillInput(this.usernamefield, '');
        await this.fillInput(this.passwordfield, '');
        await this.clickElement(this.loginbutton);

    }

    async expectErrorMessage(expectedText: string): Promise<void> {
    await expect(this.errorBanner).toBeVisible();
    await expect(this.errorBanner).toHaveText(expectedText);
    }


}