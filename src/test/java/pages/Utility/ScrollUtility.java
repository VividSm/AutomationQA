package pages.Utility;

import io.appium.java_client.AppiumBy;
import io.appium.java_client.AppiumDriver;
import org.openqa.selenium.By;
import org.openqa.selenium.Rectangle;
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

    ///전달 받은 매개 변수 Container 안에서 요소 찾기
    public WebElement FindElement(WebElement container, String text)
    {
        By childLocator = AppiumBy.androidUIAutomator(
                "new UiSelector().textContains(\"" + text + "\")");

        WebElement target = ScanInDom(container, childLocator);

        if(target == null) return null;

        return FindVisible(container, target);
    }

    ///DOM이 그려졌는지 확인
    private WebElement ScanInDom(WebElement container, By childLocator)
    {
        String prev = "";

        int maxCount = 15;
        System.out.println("스캔 시작");
        for(int i = 0; i < maxCount; i++)
        {
            List<WebElement> matches = container.findElements(childLocator);

            if(!matches.isEmpty())
            {
                System.out.println("일치하는거 찾았음");
                return matches.getFirst();
            }

            String current = CheckEndScroll(container);

            if(prev.equals(current)) break;

            prev = current;

            ScrollContainer(container, "down", 0.7);
        }

        return null;
    }

    private String CheckEndScroll(WebElement container)
    {
        return container.findElements(AppiumBy.className("android.widget.TextView"))
                .stream()
                .map(WebElement::getText)
                .collect(Collectors.joining("|"));
    }

    private void ScrollContainer(WebElement container, String direction, double percent)
    {
        System.out.println("컨테이너 스크롤");
        Map<String, Object> params = new HashMap<>();

        params.put("elementId", ((RemoteWebElement)container).getId());
        params.put("direction", direction);
        params.put("percent", percent);

        driver.executeScript("mobile: scrollGesture", params);
    }


    private WebElement FindVisible(WebElement container, WebElement target)
    {
        int maxCount = 5;

        Integer prevTop = null;

        for(int i = 0; i < maxCount; i++)
        {
            Rectangle elementRect = target.getRect();
            Rectangle containerRect = container.getRect();

            int elementTop = elementRect.getY();
            int elementBottom = elementTop + elementRect.getHeight();
            int containerTop = containerRect.getY();
            int containerBottom = containerTop + containerRect.getHeight();

            int y;

            if(elementBottom > containerBottom)
            {
                y = elementBottom - containerBottom;
            }
            else if(elementTop < containerTop)
            {
                y = elementTop - containerTop;
            }
            else
            {
                return target;
            }

            if(prevTop != null && prevTop == elementTop)
            {
                return target;
            }

            prevTop = elementTop;

            DragBy(container, y);
        }

        return target;
    }

    private void DragBy(WebElement container, int y)
    {
        System.out.println("드래그");
        Rectangle rect = container.getRect();
        int centerX = rect.getX() + rect.getWidth() / 2;
        int startY = rect.getY() + rect.getHeight() / 2;
        int endY = startY - y;

        Map<String, Object> params = new HashMap<>();
        params.put("startX", centerX);
        params.put("startY", startY);
        params.put("endX", centerX);
        params.put("endY", endY);
        params.put("speed", 1000);
        driver.executeScript("mobile: dragGesture", params);
    }

}
