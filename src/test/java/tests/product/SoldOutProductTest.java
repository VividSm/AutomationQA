package tests.product;

import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import pages.product.SoldOutProductPage;
import tests.BaseTest;
import static org.assertj.core.api.Assertions.assertThat;
public class SoldOutProductTest extends BaseTest {

    private SoldOutProductPage soldOutProduct;

    @BeforeEach
    public void ProductListPageSetup()
    {
        soldOutProduct = new SoldOutProductPage(_driver);
        soldOutProduct.GotoProductList();
        soldOutProduct.ClickSoldOutProduct();
    }

    ///재입고 알림 팝업 확인
    @Test
    public void TestRestockNotification()
    {
        soldOutProduct.OpenOptionSheet();
        soldOutProduct.OpenSizeOption();
        boolean isEnabled = soldOutProduct.FindRestockNoticeButton();

        assertThat(isEnabled)
                .isTrue();
    }

}
