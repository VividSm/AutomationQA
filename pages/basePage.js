import { expect } from "@playwright/test";


export class BasePage {
    constructor(page) {
        this.page = page;
        this.loginPageUrl = new RegExp(/^https:\/\/member\.one\.musinsa\.com/);
        this.orderPageUrl = 'order/order-form';
        this.shopPageUrl = 'order/cart';
    }

    //페이지 이동
    async movePage(link) {
        await this.page.goto(link, { waitUntil: 'domcontentloaded' });
    }

    async browserDialog(action) {

        //then으로 묶어 주지 않았을 때 click이 종료되지 않아서 accept가 되지 않음.
        const dialogPromise = this.page.waitForEvent('dialog').then(async (dialog) => {
            const message = dialog.message();
            await dialog.accept();
            return message;
        });

        await action();

        const msg = await dialogPromise;
        return msg;
    }

    //간헐적으로 노출되는 이벤트 모달 핸들러
    async browserEventModal() {
        const modalLocator = this.page.locator('[class*="modal"]');
        await this.page.addLocatorHandler(modalLocator, async () => {
            console.log('event modal active!');
            const modalCancelButton = modalLocator.getByRole('button', { name: '닫기' });
            await modalCancelButton.click();
        });
    }  
}