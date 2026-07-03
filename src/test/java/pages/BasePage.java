package pages;

import io.appium.java_client.AppiumBy;
import io.appium.java_client.AppiumDriver;
import io.appium.java_client.pagefactory.AndroidFindBy;
import io.appium.java_client.pagefactory.AppiumFieldDecorator;
import org.openqa.selenium.By;
import org.openqa.selenium.Dimension;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.PointerInput;
import org.openqa.selenium.interactions.Sequence;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import pages.Utility.ScrollUtility;

import java.time.Duration;
import java.util.Collections;
import java.util.List;


public class BasePage {
    protected AppiumDriver driver;
    protected WebDriverWait wait;

    @AndroidFindBy(id = "com.musinsa.store:id/item_category")
    protected WebElement categoryTabLocator;

    protected ScrollUtility scrollUtility;

    public BasePage(AppiumDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
        scrollUtility = new ScrollUtility(this.driver);
        PageFactory.initElements(new AppiumFieldDecorator(driver), this);
    }

    public void Click(WebElement element)
    {
        wait.until(ExpectedConditions.elementToBeClickable(element)).click();
    }

}
