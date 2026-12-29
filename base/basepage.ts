// base/BasePage.ts
import { Locator, Page, expect } from '@playwright/test';


export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  getPage(): Page {                         //async not needed as page as already been initialized in constructor and we are just returning the page object here
    return this.page;                       //this is used to send page object for taking screenshots since we are using page and not pageobject fixture in screenshot utility
  }

  async navigateTo(path = '/'): Promise<void> {
    //Logger.info(`Navigating to ${path}`);
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async expectUrlContains(segment: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(segment));
  }

  async clickElement(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  async fillInput(locator: Locator, value: string): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.fill(value);
  }
}