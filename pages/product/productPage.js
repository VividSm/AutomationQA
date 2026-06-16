import { BasePage } from "../basePage";

export class ProductPage extends BasePage {
    constructor(page) {
        super(page);

        this.sizeOptionLocator = this.page.getByRole('textbox', { name: '사이즈' });
        this.colorOptionLocator = this.page.getByRole('textbox', { name: '컬러' });
        this.addCartButtonLocator = this.page.getByRole('button', { name: '장바구니' });

        this.addCartPopupLocator = this.page.getByText('장바구니에 상품을 담았습니다');

        this.allOptionLocator = this.page.locator('[data-mds="StaticDropdownMenuItem"]');
        this.optionDropdownLocator = this.page.locator('.static-dropdown-menu').last();
        this.selectedOptionLocator = this.page.locator('[class*="SelectedOption__Item"]');
        this.addCartSnackBarLocator = this.page.locator('[class*="Snackbar__Wrap"]');
        this.dialogLocator = this.page.getByRole('dialog');
        this.dialogTextLocator = this.dialogLocator.locator('[data-mds="Typography"]');
    }

    //상품 페이지로 이동
    async gotoProductPage(productID) {
        await this.movePage(`products/${productID}`);
    }

    //옵션 드롭다운 메뉴 활성화
    //드롭다운 메뉴 활성화 상태 반환
    async activateOptionMenu(option) {
        let selectLocator;
        switch (option) {
            case '사이즈':
                selectLocator = this.sizeOptionLocator;
                break;
            case '컬러':
                selectLocator = this.colorOptionLocator;
                break;
        }

        const openState = this.page.locator('[data-mds="DropdownTriggerBox"]')
            .filter({ has: selectLocator });

        await selectLocator.click();
        return openState;
    }

    //장바구니 버튼 클릭
    async clickAddCartButton() {
        await this.addCartButtonLocator.click();
    }

    //장바구니 추가 완료 파업 내 장바구니 보기 버튼
    async clickAddCartPopupCartButton() {
        await this.page.getByRole('link', { name: '장바구니 보기' }).first().click();
    }   

    //구매하기 버튼 클릭
    async clickBuyButton() {
        const locator = await this.page.getByRole('button', { name: '회원 전용' })
            .or(this.page.getByRole('button', { name: '구매하기' }))
            .or(this.page.getByRole('button', {name :'재입고 알림 신청'}));

        await locator.click();
    }

    //상단 네비게이션 장바구니 버튼 클릭
    async clickGnbShopButton()
    {
        await this.page.getByRole('link', {name:'장바구니 페이지로 이동'}).click();
    }

    //품절이 아닌 옵션 선택
    async selectAvailableOption() {
        const allOptions = this.allOptionLocator;

        const availableOptions = allOptions.filter({ hasNotText: '품절' });
        await availableOptions.first().click();

        return this.selectedOptionLocator;
    }

    //품절인 옵션 선택
    async selectUnavailableOption() {
        const allOptions = this.allOptionLocator;
        const unavailableOptions = allOptions.filter({ hasText: '품절' });
        await unavailableOptions.first().click();

        return this.selectedOptionLocator;
    }

    //현재 진입한 상품 페이지의 상품 이름
    async getProductName() {
        const item = this.page.locator('[class*="GoodsName__Wrap"]')
            .locator('[data-mds="Typography"]');

        const text = await item.innerText();

        return text;
    }

    //선택한 상품 옵션 정보
    async getSelectItemInfo() {
        const item = this.selectedOptionLocator
            .locator('[class*="SelectedOption__Title"]')
            .locator('[data-mds="Typography"]');

        const itemTitle = await item.innerText();

        return itemTitle;
    }

    //회원 전용 상품 다이어로그 종료
    async closeUserOnlyDialog()
    {
        const dialogCloseButton = this.dialogLocator.getByRole('button', {name:'확인'});
        await dialogCloseButton.click();
    }

    //장바구니 페이지에서 추가한 상품 검색
    async searchTargetItem(selectItemName) {
        const allItemList = this.page.locator('[class*="GoodsItem__GoodsInfo"]');

        //내가 추가한 상품 아이디를 기준으로 장바구니 페이지에서 리스트를 뽑음
        const targetItem = allItemList.filter({ has: this.page.locator('[class*="GoodsItem__GoodsName"]', { hasText: selectItemName }) });
        const itemName = targetItem.locator('[class*="GoodsItem__GoodsName"]');
        const itemOption = targetItem.locator('[class*="GoodsItem__GoodsOption"]');

        return {
            "Name": itemName,
            "Option": itemOption
        };
    }

    //스낵바 문구 확인
    async addCartSnackBarText() {
        const typographyLocator = await this.addCartSnackBarLocator
            .locator('[data-mds="Typography"]');

        //스낵바 중 첫 번째 텍스트 가져옴
        const text = await typographyLocator.nth(0).innerText();
        return text;
    }

    //장바구니 담기 - 옵션 선택 필요 다이어로그 확인
    async checkSelectOptionModal() {
        return await this.browserDialog(async () => {
            //장바구니 버튼 클릭 함수를 전달
            await this.clickAddCartButton();
        });
    }

    //구매하기 - 옵션 선택 필요 다이어로그 확인
    async checkBuyOptionModal() {
        return await this.browserDialog(async () => {
            await this.clickBuyButton();
        })
    }

    //상위 옵션 선택 안내 다이어로그 확인
    async checkTopOptionModal(data) {
        if (data.hasSizeOption && data.hasColorOption) {
            return await this.browserDialog(async () => {
                const lastOption = await this.optionDropdownLocator;
                await lastOption.click();
            });
        }
    }

    //이미 선택된 옵션 안내 다이어로그 확인
    async checkAlreadyOptionModal() {
        return await this.browserDialog(async () => {
            await this.activateOptionMenu('사이즈');
            await this.selectAvailableOption();
            await this.activateOptionMenu('사이즈');
            await this.selectAvailableOption();
        });
    }
}

