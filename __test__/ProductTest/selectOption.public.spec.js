import { test, expect } from '../../Fixture/fixture';
import { ProductPage } from '../../pages/product/productPage';
import productData from './Data/productTestData.json';
import {ALERT_MESSAGE} from './Data/message.js';


// test.describe('TC-1', () => {
//     test('옵션 선택 모달 확인', async ({ productPage }) => {
//         //await productPage.addOptionEventListener();

//         await test.step('상품 페이지 진입', async () => {
//             await productPage.gotoProductPage(productData[0].productID);
//         });

//         await test.step('장바구니 버튼 클릭', async () => {
//             const msg = await productPage.checkSelectOptionModal();
//             expect(msg).toEqual(ALERT_MESSAGE.PRODUCT.OPTION_REQUIRED);
//         });
//     });
// });

// test.describe('TC-2', () => {
//     for (let data of productData) {
//         test(`상위 옵션 모달 확인 - 상품 ID - ${data.productID}`, async ({ productPage }) => {
//             test.skip(!data.hasSizeOption || !data.hasColorOption, `${data.productID} 상품은 상위 옵션이 없어 스킵하였습니다.`);

//             await test.step('상품 페이지 진입', async () =>
//             {
//                 await productPage.gotoProductPage(data.productID);
//             });

//             await test.step('하위 옵션 클릭', async () => {
//                 const msg = await productPage.checkTopOptionModal(data);
//                 expect(msg).toEqual(ALERT_MESSAGE.PRODUCT.TOP_OPTION_REQUIRED);
//             }); 
//         });
//     }
// })

// test.describe('TC-3', () => {
//     let data = productData[0];

//     test.beforeEach(async ({ productPage }) => {
//         await productPage.gotoProductPage(data.productID);
//     });

//     test('선택한 옵션 상품 추가 확인', async ({ productPage }) => {
//         await test.step('옵션 드롭다운 활성화', async () => {
//             const state = await productPage.activateOptionMenu('사이즈');
//             expect(state).toHaveAttribute('data-state', 'open');
//         });

//         await test.step('옵션 선택', async () => {
//             const result = await productPage.selectAvailableOption();
//             await expect(result).toBeVisible();
//         });
//     });
// });

// test.describe('TC-4', () => {
//     let data = productData[0];

//     test.beforeEach(async ({ productPage }) => {
//         await productPage.gotoProductPage(data.productID);
//     });

//     test('이미 선택된 옵션 모달 확인', async ({ productPage }) => {
//         const msg = await productPage.checkAlreadyOptionModal();
//         expect(msg).toEqual(ALERT_MESSAGE.PRODUCT.ALREADY_OPTION);
//     });
// });

// test.describe('TC-5', () => {
//     let data = productData[0];

//     test.beforeEach(async ({ productPage }) => {
//         await productPage.gotoProductPage(data.productID);
//     });

//     test('품절인 옵션 선택 확인', async ({ productPage }) => {
//         await test.step('옵션 드롭다운 활성화', async () => {
//             const state = await productPage.activateOptionMenu('사이즈');
//             expect(state).toHaveAttribute('data-state', 'open');
//         });

//         await test.step('품절인 옵션 선택', async () => {
//             const result = await productPage.selectUnavailableOption();
//             await expect(result).not.toBeVisible();
//         });
//     }); 
// });