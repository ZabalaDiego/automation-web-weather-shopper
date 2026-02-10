import { Page } from '@playwright/test';

export const CheckoutLocators = (page: Page) => {
  const frame = page
    .locator('iframe[name="stripe_checkout_app"]')
    .contentFrame();

  return {
    frame,

    emailInput: frame.getByRole('textbox', { name: 'Email' }),

    cardNumberInput: frame.getByRole('textbox', {
      name: /número de tarjeta|card number/i,
    }),

    expiryInput: frame.getByRole('textbox', {
      name: /mm\s*\/\s*(aa|yy)/i,
    }),

    cvcInput: frame.getByRole('textbox', {
      name: /cvv|cvc/i,
    }),

    payButton: frame.getByRole('button', {
      name: /pagar|pay/i,
    }),

    successMessage: page.getByRole('heading', {
      name: 'PAYMENT SUCCESS',
    }),
  };
};
