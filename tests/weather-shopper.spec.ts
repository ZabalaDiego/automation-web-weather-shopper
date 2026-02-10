import { test } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';
import { ProductsPage } from '../src/pages/ProductsPage';
import { CartPage } from '../src/pages/CartPage';
import { CheckoutPage } from '../src/pages/CheckoutPage';

test.describe('Weather Shopper E2E Tests', () => {

  test('Weather shopper E2E', async ({ page }) => {
    const home = new HomePage(page);
    const products = new ProductsPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await home.open();
    const temp = await home.getTemperature();
    const type = await home.shopBasedOnTemperature(temp);

    const prices =
      type === 'moisturizers'
        ? await products.buyMoisturizers()
        : await products.buySunscreens();

    await products.goToCart();

    await cart.expectItemCount(2);
    await cart.expectTotal(prices[0] + prices[1]);

    await cart.checkout();
    await checkout.fillPaymentDetails();
    await checkout.expectSuccessMessage();
  });

});
