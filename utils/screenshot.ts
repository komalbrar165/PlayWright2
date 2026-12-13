import { Page } from "@playwright/test";

export class ScreenshotUtil{

    static async capturescreenshot(page: Page, screenshotname: string){

        await page.screenshot({path: `screenshots/${screenshotname}.png`, fullPage:true});
        };


    }





