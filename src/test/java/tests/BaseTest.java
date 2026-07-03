package tests;

import io.appium.java_client.AppiumDriver;
import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.options.UiAutomator2Options;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;

import java.net.MalformedURLException;
import java.net.URI;
import java.net.URL;

public class BaseTest {

    protected AppiumDriver _driver;

    @BeforeEach
    public void SetUp() throws MalformedURLException {
        UiAutomator2Options options = new UiAutomator2Options();
        options.setPlatformName("Android");
        options.setAutomationName("UiAutomator2");
        options.setDeviceName("R3CNA04ZPAP");

        options.setAppPackage("com.musinsa.store");
        //options.setAppActivity("com.musinsa.feature.home.HomeActivity");
        options.setCapability("dontStopAppOnReset", true);
        URL serverUrl = URI.create("http://127.0.0.1:4723/").toURL();

        _driver = new AndroidDriver(serverUrl, options);
    }

    @AfterEach
    public void TearDown() {
        if (_driver != null) {
            _driver.quit();
        }
    }
}
