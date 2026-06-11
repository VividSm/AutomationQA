import { test as base, expect } from '@playwright/test';
import { LoginSetupPage } from '../pages/login/loginSetup';
import { ProductPage } from '../pages/product/productPage';

export const test = base.extend(
    {
        loginSetupPage: async ({page}, use) => {
            const loginSetupPage = new LoginSetupPage(page);
            await use(loginSetupPage);
        },
        productPage: async({page}, use) =>
        {
            const productPage = new ProductPage(page);
            await use(productPage);
        }
    }
);

export { expect } from '@playwright/test';