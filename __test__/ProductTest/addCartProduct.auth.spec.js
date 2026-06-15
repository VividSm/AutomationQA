import { test, expect } from '../../Fixture/fixture';
import { ProductPage } from '../../pages/product/productPage';
import { ALERT_MESSAGE } from './Data/message.js';
import productData from './Data/productTestData.json';


test.describe('TC-1', () => {
    let data = productData[0];

    test.beforeEach(async({productPage}) => 
    {
        await productPage.gotoProductPage(productData[0].productID);
        await productPage.activateOptionMenu('사이즈');
        await productPage.selectAvailableOption();
    });

    test('장바구니 기보유 스낵바 확인', async ({ productPage, page }) => {
        await test.step('장바구니 버튼 클릭 후 스낵바 노출', async () => {
            await productPage.clickAddCartButton();
            await expect(productPage.addCartSnackBarLocator).toBeInViewport();
        });

        await test.step('스낵바 문구 확인', async() =>{
            const snackText = await productPage.addCartSnackBarText();
            expect(snackText).toEqual(ALERT_MESSAGE.PRODUCT.ALREADY_CART_PRODUCT);
        });
    });
});

