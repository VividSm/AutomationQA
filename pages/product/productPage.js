import { BasePage } from "../basePage";

export class ProductPage extends BasePage {
    constructor(page) {
        super(page);
        this.sizeOptionAlertText = "옵션을 선택해 주세요.";
        this.topOptionAlertText = "상위 옵션을 선택해주세요.";
        this.alreadyOptionText = "이미 선택된 옵션입니다.";

        this.allOptionLocator = this.page.locator('[data-mds="StaticDropdownMenuItem"]');
        this.addCartButtonLocator = this.page.getByRole('button', { name: '장바구니' });
        this.optionDropdownLocator = this.page.locator('.static-dropdown-menu').last();
    }

    //상품 페이지로 이동
    async gotoProductPage(productID) {
        await this.movePage(`products/${productID}`);
    }

    //옵션 드롭다운 메뉴 활성화
    async activateDropdownMenu(data) {
        if (data.hasSizeOption) {
            await this.page.getByRole('textbox', { name: '사이즈' }).click();
        }

        if (data.hasColorOption) {
            await this.page.getByRole('textbox', { name: '컬러' }).click();
        }
    }

    //상위 옵션 선택 안내 모달창 확인
    async clickTopOptionWithAlertHandling(data) {
        if (data.hasSizeOption && data.hasColorOption) {
            await this.acceptBrowserAlert(this.topOptionAlertText);
            const lastOption = await this.optionDropdownLocator;
            await lastOption.click();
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

    //장바구니 버튼 클릭
    async clickAddCartButton() {
        await this.addCartButtonLocator.click();
    }

    //옵션 선택 모달 이벤트 등록
    async addOptionEventListener() {
        await this.acceptBrowserAlert(this.sizeOptionAlertText);
    }

    //이미 선택한 옵션 모달 이벤트
    async alreadyOptionEventListener() {
        await this.acceptBrowserAlert(this.alreadyOptionText);
    }
}

