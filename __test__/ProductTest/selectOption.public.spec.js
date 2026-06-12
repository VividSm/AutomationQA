import { test, expect } from '../../Fixture/fixture';
import { ProductPage } from '../../pages/product/productPage';
import productData from './Data/productTestData.json';

// test.describe('TC-1', () => {
//     test('옵션 선택 모달 확인', async ({ productPage }) => {
//         await productPage.addOptionEventListener();

//         await test.step('상품 페이지 진입', async () => {
//             await productPage.moveProductPage(productData[0].productID);
//         });

//         await test.step('장바구니 버튼 클릭', async () => {
//             await productPage.clickAddCartButton();
//         });
//     });
// });

// test.describe('TC-2', () =>
// {
//     for(let data of productData)
//     {
//         test(`상위 옵션 모달 확인 - 상품 ID - ${data.productID}`, async({productPage}) =>
//         {
//             await productPage.moveProductPage(data.productID);
//             await productPage.TopOptionEventListener(data);
//         });
//     }
// })

// test.describe('TC-3', () => {
//     for (let data of productData) {
//         test(`옵션 선택 확인 - 상품 ID - ${data.productID}`, async ({ productPage }) => {
//             await test.step('상품 페이지 진입', async () => {
//                 await productPage.moveProductPage(data.productID);
//             });

//             await test.step('옵션 드롭다운 메뉴 활성화', async () => {
//                 await productPage.activeDropdownMenu(data);
//             });
//         });
//     }
// });

test.describe('TC-4', () => {
    //상품 옵션 선택 케이스 검증

    let data = productData[0];

    test.beforeEach(async({productPage}) =>
    {
        await productPage.moveProductPage(data.productID);
    });

    test('선택한 옵션 상품 추가 확인', async({productPage}) =>
    {
        await test.step('옵션 드롭다운 활성화', async() =>
        {
            await productPage.activeDropdownMenu(data);
        });

        await test.step('품절이 아닌 옵션 선택', async() =>
        {
            await productPage.selectSizeOption();
        });
    });

    // Given : 재고가 남아 있는 상태
        // AND : 옵션 미선택 상태
    // When : 옵션 선택
    // Then :선택한 옵션 상품 추가되어야 한다.

    // Given : 재고가 남아 있고 옵션 선택 상태
    // When : 옵션 선택
    // Then : 이미 선택한 옵션 안내 모달 노출되어야 한다.
    
    // Given : 재고가 남아 있지 않은 옵션
    // When : 옵션 선택
    // Then : 옵션이 선택 되지 않아야 한다.
    
});