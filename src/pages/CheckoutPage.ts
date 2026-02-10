import { Page, expect, Locator } from '@playwright/test';
import { CheckoutLocators } from '../locators/checkout.locators';
import { PaymentData } from '../data/payment.data';

export class CheckoutPage {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = CheckoutLocators(page);
  }

  private async typeStripeFields(locator: Locator, value: string) {
    await expect(locator).toBeVisible({ timeout: 20_000 });
    await locator.fill(value);
  }

  async fillPaymentDetails() {
    await this.typeStripeFields(
      this.locators.emailInput,
      PaymentData.validCard.email
    );

    await this.typeStripeFields(
      this.locators.cardNumberInput,
      PaymentData.validCard.cardNumber
    );

    await this.typeStripeFields(
      this.locators.expiryInput,
      PaymentData.validCard.expiry
    );

    await this.typeStripeFields(
      this.locators.cvcInput,
      PaymentData.validCard.cvc
    );

    await this.locators.payButton.click();
  }

  async expectSuccessMessage() {
    await expect(this.locators.successMessage).toBeVisible({
      timeout: 10_000,
    });
  }
}

