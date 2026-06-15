import { test, expect } from '../../Fixture/fixture';
import { ProductPage } from '../../pages/product/productPage';
import { ALERT_MESSAGE } from './Data/message.js';
import productData from './Data/productTestData.json';

test.use({storageState: {}})

test.describe('TC-1', () => {
    let data = productData[0];
    let selectItemName;
    let selectItemOption;

    test.beforeEach(async ({ productPage, browser}) => {
        await productPage.broswerEventModal();
        await productPage.gotoProductPage(data.productID);
    });

    test('상품 장바구니 추가 확인', async ({ productPage, page }) => {
        await test.step('옵션 선택', async () => {
            await productPage.activateOptionMenu('사이즈');
            await productPage.selectAvailableOption();
        });

        await test.step('선택한 상품 정보 캐싱', async () => {
            selectItemName = await productPage.getProductName();
            selectItemOption = await productPage.getSelectItemInfo();
        });

        await test.step('장바구니 추가 완료 팝업', async () => {
            await productPage.clickAddCartButton();
            await expect(productPage.addCartPopupLocator).toBeVisible();
        });

        await test.step('장바구니 페이지 이동', async() =>
        {
            await productPage.clickAddCartPopupCartButton();
            const item = await productPage.searchTargetItem(selectItemName);

            await expect(item["Name"]).toContainText(selectItemName);
            await expect(item["Option"]).toContainText(selectItemOption); 
        });
    });
});