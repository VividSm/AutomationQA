import { BasePage } from "../basePage";

export class ProductPage extends BasePage {
    constructor(page) {
        super(page);

        this.sizeOptionLocator = this.page.getByRole('textbox', { name: '사이즈' });
        this.colorOptionLocator = this.page.getByRole('textbox', { name: '컬러' });

        this.allOptionLocator = this.page.locator('[data-mds="StaticDropdownMenuItem"]');
        this.addCartButtonLocator = this.page.getByRole('button', { name: '장바구니' });
        this.optionDropdownLocator = this.page.locator('.static-dropdown-menu').last();
    }

    //상품 페이지로 이동
    async gotoProductPage(productID) {
        await this.movePage(`products/${productID}`);
    }

    //옵션 드롭다운 메뉴 활성화
    async activateSizeOptionMenu() {
        const dropdownContainer = this.page.locator('[data-mds="DropdownTriggerBox"]');

        await dropdownContainer.first().waitFor({ state: 'visible' });

        const count = await dropdownContainer.count();

        for (let i = 0; i < count; i++) {
            const option = dropdownContainer.nth(i);

            const child = option.getByRole('textbox');
            const text = await child.innerText();

            await option.click();
            const state = await option.getAttribute('data-state');
            console.log('name:' + state + '/ text:' + text); 
        }

        await this.page.waitForTimeout(3000);

        // const openState = this.page.locator('[data-mds="DropdownTriggerBox"]')
        //     .filter({ has: this.sizeOptionLocator });

        // await this.sizeOptionLocator.click();
        // return openState;
    }

    async activateColorOptionMenu() {
        await this.page.getByRole('textbox', { name: '컬러' }).click();
    }


    //장바구니 버튼 클릭
    async clickAddCartButton() {
        await this.addCartButtonLocator.click();
    }

    //옵션 선택 필요 다이어로그 확인
    async checkSelectOptionModal() {
        return await this.browserDialog(async () => {
            //장바구니 버튼 클릭 함수를 전달
            await this.clickAddCartButton();
        });
    }

    //상위 옵션 선택 안내 모달창 확인
    async checkTopOptionModal(data) {
        if (data.hasSizeOption && data.hasColorOption) {
            return await this.browserDialog(async () => {
                const lastOption = await this.optionDropdownLocator;
                await lastOption.click();
            });
        }
    }


    //품절이 아닌 옵션 선택
    async selectAvailableSizeOption() {
        const allOptions = this.allOptionLocator;

        const availableOptions = allOptions.filter({ hasNotText: '품절' });
        const sizeText = await availableOptions.first().innerText();
        await availableOptions.first().click();

        const size = sizeText.split('\n')[0];
    }

    //품절인 옵션 선택
    async selectUnavailableSizeOption() {
        const allOptions = this.allOptionLocator;
        const unavailableOptions = allOptions.filter({ hasText: '품절' });
        await unavailableOptions.first().click();

        const selectedOptions = this.page
            .locator('[class*="SelectedOption__Container"]')
            .locator('[class*="SelectedOption__Item"]');

        return selectedOptions;
    }
}

