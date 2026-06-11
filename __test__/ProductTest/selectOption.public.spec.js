import { test, expect } from '../../Fixture/fixture';

import productData from './Data/productTestData.json';


test.describe('TC-1', () => {
    for (let data of productData) {
        test(`옵션 선택 확인 - 상품 ID - ${data.productID}`, async ({ productPage }) => {
            await test.step('상품 페이지 진입', async () => {
                await productPage.moveProductPage(data.productID);
            });

            await test.step('옵션 드롭다운 메뉴 활성화', async () => {
                await productPage.activeDropdownMenu(data); 
            });
        });
    }
});

test.describe('TC-2', () =>
{
    test('옵션 선택 모달 확인', async({productPage}) =>
    {
        await productPage.addOptionEventListener();

        await test.step('상품 페이지 진입', async () => {
            await productPage.moveProductPage(productData[0].productID);
        }); 

        await test.step('장바구니 버튼 클릭', async () =>
        {
            await productPage.clickAddCartButton();
        }); 
    });
});

test.describe('TC-3', () =>
{
    
});
