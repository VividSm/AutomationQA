import { test as base } from '@playwright/test';
import { LoginSetupPage } from '../pages/login/loginSetup';

export const test = base.extend(
    {
        loginSetupPage: async ({page}, use) => {
            const loginSetupPage = new LoginSetupPage(page);
            await use(loginSetupPage);
        }
    }
);

export { expect } from '@playwright/test';