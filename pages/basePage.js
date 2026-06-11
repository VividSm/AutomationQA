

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
}