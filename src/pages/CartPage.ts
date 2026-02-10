import { Page, expect } from '@playwright/test';
import { CartLocators } from '../locators/cart.locators';

export class CartPage {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = CartLocators(page);
  }

  async expectItemCount(expected: number) {
    await expect.poll(
      async () => await this.locators.rows.count(),
      { timeout: 10_000 }
    ).toBe(expected);
  }

  async getTotal(): Promise<number> {
    const text = await this.locators.totalAmount.textContent();
    return Number(text?.replace(/[^\d.]/g, ''));
  }

  async expectTotal(expected: number) {
    await expect.poll(
      async () => await this.getTotal(),
      { timeout: 10_000 }
    ).toBe(expected);
  }

  async checkout() {
    await this.locators.payWithCardButton.click();
  }
}
