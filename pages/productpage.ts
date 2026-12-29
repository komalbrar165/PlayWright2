import { Locator, Page } from "@playwright/test";
import { testData } from "../testdata/testdata";
import { BasePage } from "../base/basepage";

export class ProductPage extends BasePage {

    //page: Page;
    productTitle: Locator;
    productTitleLocator: Locator;

    constructor(page: Page) {
        super(page);
        //this.page = page;
        this.productTitle = page.getByText(testData.products.backpack);
        this.productTitleLocator = page.locator('.inventory_item_name');
    }

    async clickProductTitle() {
        await this.clickElement(this.productTitle);
    }

    async getProductTitleCount() {
        await this.page.waitForSelector('.inventory_item_name');
        return await this.productTitleLocator.count();
    }

    async expectLoaded(): Promise<void> {
    await this.expectUrlContains('/inventory.html');                    //expectUrlContains comes from basepage.ts file where we have defined expectUrlContains method which takes segment as parameter and checks if the current url contains that segment or not

  }
}