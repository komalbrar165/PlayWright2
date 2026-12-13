import { Locator, Page } from "@playwright/test";

export class ProductPage {

    page: Page;
    productTitle: Locator;
    productTitleLocator: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productTitle = page.getByText('Sauce Labs Backpack');
        this.productTitleLocator = page.locator('.inventory_item_name');
    }

    async clickProductTitle() {
        await this.productTitle.click();
    }

    async getProductTitleCount() {
        await this.page.waitForSelector('.inventory_item_name');
        return await this.productTitleLocator.count();
    }
}