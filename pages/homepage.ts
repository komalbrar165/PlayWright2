import { Locator,Page } from "@playwright/test";

export class Homepage {

    page: Page;
    usernamefield: Locator;
    passwordfield: Locator;
    loginbutton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernamefield = page.locator('#user-name');
        this.passwordfield = page.locator('#password');
        this.loginbutton = page.locator('#login-button');
    }

    async login(username: string, password: string) {
        await this.usernamefield.fill(username);
        await this.passwordfield.fill(password);
        await this.loginbutton.click();
    }

}