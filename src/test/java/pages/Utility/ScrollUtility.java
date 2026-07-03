package pages.Utility;

import io.appium.java_client.AppiumBy;
import io.appium.java_client.AppiumDriver;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.remote.RemoteWebElement;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class ScrollUtility {

    private AppiumDriver driver;

    public ScrollUtility(AppiumDriver driver)
    {
        this.driver = driver;
    }

    public WebElement FindElement(WebElement container, String text)
    {
        int maxScroll = 15;

        By childLocator = AppiumBy.androidUIAutomator("new UiSelector().textContains(\"" + text + "\")");

        String prev = "";

        for(int i = 0; i < maxScroll; i++)
        {
            List<WebElement> matches = container.findElements(childLocator);

            if(!matches.isEmpty() && matches.getFirst().isDisplayed())
            {
                return matches.getFirst();
            }

            String current = ContainerScroll(container);

            if(current.equals(prev))
            {
                break;
            }

            prev = current;

            Map<String, Object> params = new HashMap<>();

            params.put("elementId", ((RemoteWebElement)container).getId());
            params.put("direction", "down");
            params.put("percent", 0.7);

            driver.executeScript("mobile: scrollGesture", params);
        }

        System.out.println("옵션 찾지 못함");

        return null;
    }

    private String ContainerScroll(WebElement container)
    {
        return container.findElements(AppiumBy.className("android.widget.TextView"))
                .stream()
                .map(WebElement::getText)
                .collect(Collectors.joining("|"));
    }

}
