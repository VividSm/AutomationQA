import { test, expect } from '../../Fixture/fixture';
import { ProductPage } from '../../pages/product/productPage';
import { ALERT_MESSAGE } from './Data/message.js';
import productData from './Data/productTestData.json';



test.describe('TC-1', () => {
    let data = productData[1];

    test.beforeEach(async ({ productPage }) => {
        await productPage.gotoProductPage(data.productID);
    });

    test('일반 상품 - 옵션 선택 다이어로그 확인', async ({ productPage, page }) => {
        await test.step('구매하기 버튼 클릭', async () => {
            const msg = await productPage.checkBuyOptionModal();
            expect(msg).toEqual(ALERT_MESSAGE.PRODUCT.OPTION_REQUIRED);
        });
    });

    test('비회원 - 구매 로그인 페이지 이동 확인', async ({ productPage, page }) => {
        await test.step('옵션 드롭다운 활성화', async () => {
            const state = await productPage.activateOptionMenu('사이즈');
            expect(state).toHaveAttribute('data-state', 'open');
        });

        await test.step('옵션 선택', async () => {
            const result = await productPage.selectAvailableOption();
            await expect(result).toBeVisible();
        });

        await test.step('구매 하기 버튼 클릭', async () =>
        {
            await productPage.clickBuyButton(); 
            await expect(page).toHaveURL(/^https:\/\/member\.one\.musinsa\.com/);
        }); 
    });
});


test.describe('TC-2', () => {
    let data = productData[0];
    test.beforeEach(async ({ productPage }) => {
        await productPage.gotoProductPage(data.productID);
    });

    test('회원 전용 상품 - 회원 전용 안내 다이어로그 확인', async ({ productPage, page }) => {

        await test.step('회원 전용 버튼 클릭', async () => {
            await productPage.clickBuyButton();
            await expect(productPage.dialogLocator).toBeVisible();
            await expect(productPage.dialogTextLocator).toHaveText(ALERT_MESSAGE.PRODUCT.USER_ONLY_PRODUCT);
        });

        await test.step('회원 전용 다이어로그 닫기', async () => {
            await productPage.closeUserOnlyDialog();
            await expect(page).toHaveURL(/^https:\/\/member\.one\.musinsa\.com/);
        });
    });
});

test.describe('TC-3', () => {
    let data = productData[2];

    test.beforeEach(async ({ productPage }) => {
        await productPage.gotoProductPage(data.productID);
    });

    test('재입고 알림 신청 다이얼로그 확인', async ({ productPage, page }) => {
        await test.step('재입고 알림 신청 버튼 클릭', async () => {
            await productPage.clickBuyButton();
            await expect(productPage.dialogLocator).toBeVisible();
            await expect(productPage.dialogTextLocator).toHaveText(ALERT_MESSAGE.PRODUCT.RESTOCK_NOTIFICATION);
        });

        await test.step('재입고 알림 신청 다이어로그 닫기', async () => {
            await productPage.closeUserOnlyDialog();
            await expect(page).toHaveURL(page.url());
        });
    }); 
});