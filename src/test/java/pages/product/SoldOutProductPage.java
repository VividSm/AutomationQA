package pages.product;

import io.appium.java_client.AppiumDriver;

public class SoldOutProductPage extends BaseProductPage {

    public SoldOutProductPage(AppiumDriver driver)
    {
        super(driver);
    }

    ///품절 상품 클릭
    public void ClickSoldOutProduct()
    {
        Click(soldOutProductLocator);
    }

}
