import { BasePage } from "../basePage";
import { env } from 'node:process';

export class LoginSetupPage extends BasePage {
    constructor(page) {
        super(page);
    }

    async moveLoginPage() {
        //기본 URL 이동
        await this.movePage('');

        await this.page.waitForTimeout(5000);

        const loginBtn = this.page.getByRole('link', { name: '로그인 페이지로 이동' });

        //로그인 정보 캐싱 처리
        if (await loginBtn.isVisible({ timeout: 3000 })) {
            await loginBtn.click();

            const idTextBox = await this.page.getByRole('textbox', { name: '통합계정 또는 이메일' });

            await idTextBox.click();
            await idTextBox.fill(env.TEST_USER_ID);

            const pwTextBox = await this.page.getByRole('textbox', { name: '비밀번호' });
            await pwTextBox.click();
            await pwTextBox.fill(env.TEST_USER_PW);

            await this.page.getByRole('button', { name: '로그인' }).click();

            //로그인 완료 후 메인페이지 이동 대기
            await this.page.waitForURL();

            //로그인 정보 저장
            await this.page.context().storageState({path:'./testState/test-state.json'});
        }
    }
}