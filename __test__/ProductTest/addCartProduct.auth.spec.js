import { test, expect } from '../../Fixture/fixture';
import { ProductPage } from '../../pages/product/productPage';
import { ALERT_MESSAGE } from './Data/message.js';
import productData from './Data/productTestData.json';


test.describe('TC-1', () => {
    let data = productData[0];

    test('장바구니 기보유 스낵바 확인', async ({ productPage,page }) => {
        await productPage.gotoProductPage(data.productID);
        await page.waitForTimeout(5000);
    });
});