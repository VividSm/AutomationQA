import{test as setup, expect} from '../../Fixture/fixture';

setup('로그인 상태 캐싱', async({loginSetupPage}) =>
{
    await loginSetupPage.moveLoginPage();
});

