package pages.product;

import io.appium.java_client.AppiumDriver;
import io.appium.java_client.pagefactory.AndroidFindBy;
import org.openqa.selenium.WebElement;
import pages.BasePage;

public class BaseProductPage extends BasePage {

    /// 카테고리 - 신발 메뉴
    @AndroidFindBy(xpath = "(//android.widget.TextView[@text=\"신발\"])[1]")
    protected WebElement shoesMenuLocator;

    /// 신발 인기 라인업 로케이터
    @AndroidFindBy(uiAutomator = "new UiSelector().className(\"android.view.View\").instance(58)")
    protected WebElement shoesLineupLocator;

    /// 품절 상태인 상품
    @AndroidFindBy(accessibility = "삼바 OG - 블랙:크림화이트 / JQ5141 상품상세로 이동")
    protected WebElement soldOutProductLocator;

    /// 재고가 남아 있는 상품
    @AndroidFindBy(accessibility = "삼바 OG - 베이지:다크브라운 / JR2660 상품상세로 이동")
    protected WebElement availableProductLocator;

    /// 구매하기 버튼
    @AndroidFindBy(uiAutomator = "new UiSelector().text(\"구매하기\")")
    protected WebElement buyButtonLocator;

    /// 사이즈 드롭다운 메뉴
    @AndroidFindBy(className = "android.widget.EditText")
    protected WebElement sizeDropdownLocator;

    /// 드롭다운 옵션 컨테이너
    @AndroidFindBy(uiAutomator = "new UiSelector().className(\"android.view.View\").instance(43)")
    protected WebElement sizeContainerLocator;

    @AndroidFindBy(id = "android:id/parentPanel")
    protected WebElement loginPanelLocator;


    public BaseProductPage(AppiumDriver driver) {
        super(driver);
    }

    /// 상품 리스트 페이지 진입
    public void GotoProductList() {
        Click(categoryTabLocator);

        Click(shoesMenuLocator);
        Click(shoesLineupLocator);
    }

    /// 구매하기 버튼 클릭 -> 바텀 시트 활성화
    public void OpenOptionSheet() {
        Click(buyButtonLocator);
    }

    /// 사이즈 드롭다운 옵션 활성화
    public void OpenSizeOption() {
        Click(sizeDropdownLocator);
    }

    /// 재입고 알림 버튼 검색
    public boolean FindRestockNoticeButton() {
        WebElement target = scrollUtility.FindElement(sizeContainerLocator, "재입고 알림");

        Click(target);

        return loginPanelLocator.isEnabled();
    }
}
