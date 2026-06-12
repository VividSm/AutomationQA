import { BasePage } from "../basePage";

export class ProductPage extends BasePage {
    constructor(page) {
        super(page);
        this.sizeOptionAlertText = "옵션을 선택해 주세요.";
        this.topOptionAlertText = "상위 옵션을 선택해주세요.";
        this.addCartButtonLocator = this.page.getByRole('button', { name: '장바구니' });
        
        this.optionDropdownLocator = this.page.locator('.static-dropdown-menu').last();
    }

    //상품 페이지로 이동
    async moveProductPage(productID) {
        await this.movePage(`products/${productID}`);
    }

    //옵션 드롭다운 메뉴 활성화
    async activeDropdownMenu(data) {
        if (data.hasSizeOption) {
            await this.page.getByRole('textbox', { name: '사이즈' }).click();
        }

        if (data.hasColorOption) {
            await this.page.getByRole('textbox', { name: '컬러' }).click();
        }
    }

    //상위 옵션 선택 안내 모달창 확인
    async TopOptionEventListener(data)
    {
        if(data.hasSizeOption && data.hasColorOption)
        {
            await this.acceptBrowserAlert(this.topOptionAlertText);
            const lastOption = await this.optionDropdownLocator;
            await lastOption.click();
        }
    }


    //사이즈 옵션 선택
    async selectSizeOption()
    {
        const allOptions = this.page.locator('[data-mds="StaticDropdownMenuItem"]');

        const availableOptions = allOptions.filter({hasNotText:'품절'});
        const sizeText = await availableOptions.first().innerText();
        await availableOptions.first().click();

        const size = sizeText.split('\n')[0];
    }

    //장바구니 버튼 클릭
    async clickAddCartButton() {
        await this.addCartButtonLocator.click();
    }

    //옵션 선택 모달 이벤트 등록
    async addOptionEventListener()
    {
        await this.acceptBrowserAlert(this.sizeOptionAlertText);
    }

}

