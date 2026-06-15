import{test as setup, expect} from '../../Fixture/fixture';
import fs from 'fs';

const authFile = './testState/test-state.json';

setup('로그인 상태 캐싱', async({loginSetupPage}) =>
{
    //파일이 존재하는지 확인
    if(fs.existsSync(authFile))
    {
        console.log('기존 로그인 json 파일 존재 - 로그인 건너띔');
        return;
    }

    console.log('로그인 json 없음, 로그인 진행');
    await loginSetupPage.moveLoginPage();
});

