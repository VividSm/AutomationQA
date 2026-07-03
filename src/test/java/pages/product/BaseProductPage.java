package pages.product;

import io.appium.java_client.AppiumBy;
import io.appium.java_client.AppiumDriver;
import io.appium.java_client.pagefactory.AndroidFindBy;
import org.openqa.selenium.By;
import org.openqa.selenium.Dimension;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.PointerInput;
import org.openqa.selenium.interactions.Sequence;
import org.openqa.selenium.support.ui.ExpectedConditions;
import pages.BasePage;
import org.openqa.selenium.WebElement;

import java.time.Duration;
import java.util.Collections;
import java.util.List;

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
    @AndroidFindBy(uiAutomator = "new UiSelector().className(\"android.view.View\").instance(42)")
    protected WebElement sizeDropdownLocator;

    @AndroidFindBy(uiAutomator = "new UiSelector().className(\"android.view.View\").instance(43)")
    protected WebElement sizeContainerLocator;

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

    /// 전체 사이즈 옵션 확인
    public void FindSizeOption() {
        WebElement find = scrollUtility.FindElement(sizeContainerLocator, "300");

        System.out.println("찾았음 : " + find.getText());

    }



}
