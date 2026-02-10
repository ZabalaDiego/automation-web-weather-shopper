# weather-shopper-automation

## Description

End-to-end test automation project developed using **Playwright** and **TypeScript** to validate the complete purchase flow of the **Weather Shopper** e-commerce application.  
The project follows the **Page Object Model (POM)** pattern, with proper separation of locators, test data, and reusable methods for better maintainability and scalability.

The application automates a temperature-based shopping flow where users purchase either moisturizers (cold weather) or sunscreens (hot weather) based on the current temperature displayed.


## Technologies

- Playwright  
- TypeScript  
- Node.js  
- npm  
- HTML Reporter  
- JSON Reporter  
- Trace Viewer  


## Requirements

- **Node.js**
- **npm**
- Browsers managed by Playwright:
  - Chromium (recommended)  
  - Firefox  
  - WebKit  


## Installation

### 1. Clone the repository

```bash
git clone https://github.com/ZabalaDiego/automation-web-weather-shopper.git
cd automation-web-weather-shopper
```

### 2. Install dependencies
```bash
npm install
```
- This will install all required dependencies (Playwright, TypeScript, etc.).

### 3. Install Playwright browsers
```bash
npx playwright install chromium
```



## Project Structure
```bash
/src
  /pages      -> Page Object classes (HomePage, ProductsPage, CartPage, CheckoutPage)
  /locators   -> Web locators organized by page
  /data       -> Test data (payment info, product keywords)

/tests        -> Test specifications

playwright.config.ts  -> Playwright configuration
package.json          -> Dependencies and scripts
tsconfig.json         -> TypeScript configuration
README.md             -> Project documentation
```


## Test Scenarios

The test automation covers the following flow:

1. **Read temperature** from the home page
2. **Navigate to the appropriate shop:**
   - Moisturizers if temperature < 19°C
   - Sunscreens if temperature > 34°C
3. **Add 2 cheapest products** containing specific keywords:
   - **Moisturizers:** Products with "Aloe" and "Almond"
   - **Sunscreens:** Products with "SPF-30" and "SPF-50"
4. **Validate cart total** matches the sum of selected products
5. **Complete payment** with test card information
6. **Verify success message** is displayed

## Test Execution

### Run all tests
```bash
npm test
```

### Run tests in headed mode (visible browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests with UI mode (interactive)
```bash
npm run test:ui
```

### Generate and view HTML report
```bash
npm run report
```

### Open Playwright Codegen (record tests)
```bash
npm run codegen
```

## Reports

After test execution, the following artifacts are generated:

- **HTML Report:** Interactive report with test results, screenshots, and traces
  - Run `npm run report` to view
- **JSON Report:** Machine-readable test results in `test-results.json`
- **Screenshots:** Captured automatically on test failure
- **Videos:** Recorded automatically on test failure
- **Traces:** Full execution trace for debugging (viewable in Playwright Trace Viewer)

All artifacts are stored in the `test-results/` directory.


## Configuration

### Playwright Config (`playwright.config.ts`)

The configuration includes:

- **Base URL:** `https://weathershopper.pythonanywhere.com`
- **Retries:** 1 retry on failure (2 on CI)
- **Timeouts:**
  - Action timeout: 15 seconds
  - Navigation timeout: 30 seconds
  - Test timeout: 60 seconds
- **Artifacts:**
  - Trace: On first retry
  - Screenshot: On failure
  - Video: On failure
- **Browser:** Chromium (Desktop Chrome viewport)
- **Workers:** 1 (sequential execution)



## Architecture

## 📄 Page Objects Overview

### **HomePage** (`src/pages/HomePage.ts`)

- **`open()`**  
  Navigates to the Weather Shopper home page.

- **`getTemperature()`**  
  Retrieves and returns the current temperature displayed on the page as a numeric value.

- **`shopBasedOnTemperature(temp)`**  
  Applies the main business rule:
  - `< 19°C` → navigates to **Moisturizers**
  - `> 34°C` → navigates to **Sunscreens**

  Throws a descriptive error if the temperature is outside the valid range.  
  Returns the shopping type: `'moisturizers' | 'sunscreens'`.


### **ProductsPage** (`src/pages/ProductsPage.ts`)

- **`buyMoisturizers()`**  
  Selects and adds to the cart:
  - the **cheapest moisturizer containing Aloe**
  - the **cheapest moisturizer containing Almond**

  Returns an array with the selected product prices.  
  Fails explicitly if the required products are not available.

- **`buySunscreens()`**  
  Selects and adds to the cart:
  - the **cheapest SPF-50 sunscreen**
  - the **cheapest SPF-30 sunscreen**

  Supports real-world text variations such as `SPF-50`, `SPF 50`, or `SPF50`.  
  Returns an array with the selected product prices or fails with a clear business-level error if the products are not available.

- **`goToCart()`**  
  Navigates to the shopping cart page.


### **CartPage** (`src/pages/CartPage.ts`)

- **`expectItemCount(expected)`**  
  Validates that the cart contains the expected number of products based on actual cart rows.

- **`getTotal()`**  
  Retrieves the cart total displayed on the page as a numeric value.

- **`expectTotal(expected)`**  
  Verifies that the cart total matches the expected sum of the selected products.

- **`checkout()`**  
  Proceeds to the payment flow via Stripe Checkout.


### **CheckoutPage** (`src/pages/CheckoutPage.ts`)

- **`fillPaymentDetails()`**  
  Completes the payment form inside the **Stripe Checkout iframe** (`stripe_checkout_app`) using:
  - explicit visibility synchronization
  - human-like typing (`type` with delay)

  Compatible with both English and Spanish UI labels.

- **`expectSuccessMessage()`**  
  Validates the **`PAYMENT SUCCESS`** message.  


## Test Data

### Payment Information (`src/data/payment.data.ts`)

Test credit card details (Stripe test mode):
```typescript
{
  email: 'test@test.com',
  cardNumber: '4242 4242 4242 4242',
  expiry: '12 / 34',
  cvc: '123',
  zip: '12345'
}
```

### Product Keywords (`src/data/products.data.ts`)

Keywords used to identify products:
- **Moisturizers:** "Aloe", "Almond"
- **Sunscreens:** "SPF-30", "SPF-50"


## Best Practices Applied

- ✅ **Page Object Model (POM)** for maintainability
- ✅ **Separation of concerns:**
  - Test logic separate from page interactions
  - Locators in dedicated files
  - Test data externalized
- ✅ **TypeScript** for type safety
- ✅ **Explicit waits** with timeouts
- ✅ **Iframe handling** for payment form
- ✅ **Dynamic test flow** based on application state (temperature)
- ✅ **Error handling** with descriptive messages
- ✅ **Logging** for debugging and traceability
- ✅ **Retry logic** for flaky tests
- ✅ **Artifacts capture** on failure (screenshots, videos, traces)
- ✅ **Reusable methods** in BasePage



## Known Issues

### Issue #1 – Temperature dependency

**Description:**  
Tests can only run when the displayed temperature is either **below 19°C** or **above 34°C**.  
If the temperature is between **19°C and 34°C**, there is no valid shopping path according to the business rules, and the test will fail.

**Workaround / Handling:**  
The test includes explicit validation of the temperature and throws a **descriptive error** when the value is outside the valid ranges.

**Severity:** Low  
**Status:** Expected behavior (business rule)


### Issue #2 – Product data variability (SPF availability)

**Description:**  
The application does not guarantee that both required sunscreen products (**SPF-50 and SPF-30**) are always available.  
Product data is randomized, and in some executions one of the required SPF variants may be missing.

**Impact:**  
The test may fail even though the application is functioning as designed.

**Workaround / Handling:**  
The test validates product availability explicitly and fails with a **clear, business-level error message** when the required products are not present, instead of failing due to flakiness or selector issues.

**Severity:** Medium  
**Status:** Known application data limitation

### Issue #3 – Stripe intermittent payment failures

**Description:**  
The payment screen is intentionally designed to fail approximately **5% of the time**, as stated in the challenge instructions.

**Impact:**  
Tests may fail intermittently even when all steps are correct.

**Solution implemented:**  
A controlled retry mechanism is applied to the payment submission, ensuring test stability without masking real failures.

**Severity:** Low  
**Status:** Expected behavior (by design)


## Troubleshooting

### Tests fail with "No product found containing keyword"

**Cause:** Incorrect product keywords for the current shop (moisturizers vs sunscreens)

**Solution:** Verify the test is using correct keywords:
- Temperature < 19°C → Use "Aloe", "Almond"
- Temperature > 34°C → Use "SPF-30", "SPF-50"


### Timeout errors in checkout

**Cause:** Stripe iframe takes too long to load

**Solution:**
1. Increase timeout in `CheckoutPage.ts`
2. Check network connectivity
3. Review trace file to see exact failure point



### Browser not found

**Cause:** Playwright browsers not installed

**Solution:**
```bash
npx playwright install chromium
```


## Future Improvements

- [ ] Add tests for edge cases (temperature in 19-34°C range)
- [ ] Implement negative test scenarios (invalid card, insufficient stock)
- [ ] Add data-driven testing with multiple product combinations
- [ ] Implement parallel execution for different browsers
- [ ] Add API tests for backend validation
- [ ] Integrate with CI/CD pipeline (GitHub Actions, Jenkins)
- [ ] Add Allure reporting for better visualization
- [ ] Implement visual regression testing


## Author

**Diego Zabala**  
QA Automation Engineer  
