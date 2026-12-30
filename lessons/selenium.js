LESSONS["selenium"] = [
    ["Dùng Selenium", "Using Selenium", [
      ["Điều khiển trình duyệt", "Driving a browser",
        "Selenium Manager tự tải driver phù hợp. Đóng bằng `quit` để không còn tiến trình trình duyệt chạy ngầm.",
        "Selenium Manager downloads the right driver. Close with `quit` so no browser process is left behind.",
        [[`from selenium import webdriver
from selenium.webdriver.common.by import By

options = webdriver.ChromeOptions()
options.add_argument("--headless=new")
driver = webdriver.Chrome(options=options)
try:
    driver.get("https://example.com")
    print(driver.find_element(By.TAG_NAME, "h1").text)
finally:
    driver.quit()`, ""]]],
      ["Chờ đúng cách", "Waiting properly",
        "Chờ theo điều kiện bằng `WebDriverWait`, không dùng `time.sleep`. Đừng trộn implicit wait với explicit wait.",
        "Wait for a condition with `WebDriverWait`, not `time.sleep`. Don't mix implicit and explicit waits.",
        [[`from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

wait = WebDriverWait(driver, 10)
wait.until(EC.element_to_be_clickable((By.ID, "submit"))).click()
wait.until(EC.url_contains("/dashboard"))`, ""]]],
      ["Page Object và Grid", "Page Objects and Grid",
        "Gom selector của mỗi trang vào một class, giao diện đổi thì sửa một chỗ. Grid chạy test trên nhiều trình duyệt cùng lúc.",
        "Keep each page's selectors in one class, so a UI change is fixed in one place. Grid runs tests on many browsers at once.",
        [[`class LoginPage:
    def __init__(self, driver):
        self.driver = driver

    def sign_in(self, email, password):
        self.driver.find_element(By.ID, "email").send_keys(email)
        self.driver.find_element(By.ID, "password").send_keys(password)
        self.driver.find_element(By.CSS_SELECTOR, "button[type=submit]").click()`, ""],
        [`docker run -d -p 4444:4444 --shm-size=2g selenium/standalone-chrome`, "", "sh"]]]
    ]]
];
