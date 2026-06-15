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
        this.addCartSnackBarLocator = this.page.locator('[class^="Snackbar__Wrap"]');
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

    async addCartSnackBarText()
    {
        const text = await this.addCartSnackBarLocator.innerText();
        console.log('text:' + text);
    }

    //옵션 선택 필요 다이어로그 확인
    async checkSelectOptionModal() {
        return await this.browserDialog(async () => {
            //장바구니 버튼 클릭 함수를 전달
            await this.clickAddCartButton();
        });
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

