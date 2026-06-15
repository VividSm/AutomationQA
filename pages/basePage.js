import { expect } from "@playwright/test";


export class BasePage {
    constructor(page) {
        this.page = page;
    }

    //페이지 이동
    async movePage(link) {
        await this.page.goto(link, { waitUntil: 'domcontentloaded' });
    }

    // 브라우저 모달창 확인
    // alertMessage : 모달창에 노출될 텍스트
    async acceptBrowserAlert(alertMessage) {
        await this.page.once('dialog', async dialog => {
            if (alertMessage) {
                console.log(`모달창 :${dialog.message()} / ${alertMessage}`);
                expect(dialog.message()).toBe(alertMessage);
            }

            await dialog.accept();
        });
    }

    async browserDialog(action) {
        
        //then으로 묶어 주지 않았을 때 click이 종료되지 않아서 accept가 되지 않음.
        const dialogPromise = this.page.waitForEvent('dialog').then(async (dialog)=>
        {
            const message = dialog.message();
            await dialog.accept();
            return message; 
        });

        await action();

        const msg = await dialogPromise; 
        return msg;
    }

    //간헐적으로 노출되는 이벤트 모달 핸들러
    async broswerEventModal()
    {
        const modalLocator = this.page.locator('[class*="modal"]');
        await this.page.addLocatorHandler(modalLocator, async() =>
        {
            console.log('event modal active!');
            const modalCancleButton = modalLocator.getByRole('button', {name:'닫기'});
            await modalCancleButton.click();
        });
    }

}