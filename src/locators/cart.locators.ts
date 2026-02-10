import { Page } from '@playwright/test';

export const CartLocators = (page: Page) => ({
  rows: page.locator('tbody tr'),

  totalAmount: page.locator('#total'),

  payWithCardButton: page.getByRole('button', {
    name: /pay with card/i,
  }),
});
