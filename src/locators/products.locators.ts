import { Page } from '@playwright/test';

export const ProductsLocators = (page: Page) => ({
  productCards: page.locator('.text-center.col-4'),

  cartButton: page.getByRole('button', {
    name: /cart/i,
  }),
});
