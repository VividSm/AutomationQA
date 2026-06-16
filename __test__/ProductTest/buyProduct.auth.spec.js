import { test, expect } from '../../Fixture/fixture';
import { ProductPage } from '../../pages/product/productPage';
import { ALERT_MESSAGE } from './Data/message.js';
import productData from './Data/productTestData.json';



test.describe('TC-1', () => {
    let data = productData[0];
    let productName;
    let productOption;

    test.beforeEach(async ({ productPage }) => {
        await productPage.gotoProductPage(data.productID);
        await productPage.activateOptionMenu('사이즈');
        await productPage.selectAvailableOption();
        productName = await productPage.getProductName();
        productOption = await productPage.getSelectItemInfo();
    });

    test('주문서 페이지 이동 확인', async ({ productPage, page }) => {
        await test.step('구매하기 버튼 클릭', async () => {
            await productPage.clickBuyButton();
            await expect(page).toHaveURL(productPage.orderPageUrl);
        });
    });

    test('상품 장바구니 추가 확인', async ({ productPage, page }) => {
        await test.step('상단 네비게이션 장바구니 버튼 클릭', async () => {
            await productPage.clickGnbShopButton();
            await expect(page).toHaveURL(productPage.shopPageUrl);
        });

        await test.step('상품 리스트 확인', async () => {
            const item = await productPage.searchTargetItem(productName);

            await expect(item["Name"]).toContainText(productName);
            await expect(item["Option"]).toContainText(productOption);
        })
    });
});