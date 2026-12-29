import { test as base } from '@playwright/test';
import { Homepage } from '../pages/homepage';
import { ProductPage } from '../pages/productpage';

type MyFixture = 
{
   homepage: Homepage;
   productpage: ProductPage;
}

export const test = base.extend<MyFixture>({                //using this fixture we can create page objects for homepage and productpage and use it in test cases                         

    homepage: async({page}, use)=>{
        
        const homepage = new Homepage(page);
        await use(new Homepage(page));
    },

    productpage: async({page}, use)=>{
        
        const productpage = new ProductPage(page);
        await use(productpage);
    },

    }
)