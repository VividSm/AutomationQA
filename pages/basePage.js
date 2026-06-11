import { expect } from "@playwright/test";


export class BasePage
{
    constructor(page)
    {
        this.page = page;
    }

    //페이지 이동
    async movePage(link)
    {
        await this.page.goto(link, {waitUntil:'domcontentloaded'});
    }

    //브라우저 모달창 확인
    //alertMessage : 모달창에 노출될 텍스트
    async acceptBrowserAlert(alertMessage)
    {
        await this.page.once('dialog', async dialog =>
        {
            if(alertMessage)
            {
                console.log(`모달창 :${dialog.message()} / ${alertMessage}`);
                expect(dialog.message()).toBe(alertMessage);
            }

            await dialog.accept();
        });
    }
}