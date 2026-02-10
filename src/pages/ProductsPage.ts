import { Page, Locator } from '@playwright/test';
import { ProductsLocators } from '../locators/products.locators';

export class ProductsPage {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = ProductsLocators(page);
  }

  private async addCheapestProductByRule(
    rule: RegExp
  ): Promise<number | null> {
    const products = this.locators.productCards;
    await products.first().waitFor({ state: 'visible' });

    let cheapestPrice = Number.MAX_VALUE;
    let cheapestProduct: Locator | null = null;

    const count = await products.count();

    for (let i = 0; i < count; i++) {
      const card = products.nth(i);
      const text = (await card.textContent()) ?? '';

      if (!rule.test(text)) continue;

      const priceMatch = text.match(/Price:\s*Rs\.\s*(\d+)/i);
      if (!priceMatch) continue;

      const price = Number(priceMatch[1]);

      if (price < cheapestPrice) {
        cheapestPrice = price;
        cheapestProduct = card;
      }
    }

    if (!cheapestProduct) {
      console.warn(`No product found for rule ${rule}`);
      return null;
    }

    const addButton = cheapestProduct.getByRole('button', { name: 'Add' });
    await addButton.click();

    return cheapestPrice;
  }

  async buyMoisturizers(): Promise<number[]> {
    const prices: number[] = [];

    const aloe = await this.addCheapestProductByRule(/aloe/i);
    if (aloe !== null) prices.push(aloe);

    const almond = await this.addCheapestProductByRule(/almond/i);
    if (almond !== null) prices.push(almond);

    if (prices.length !== 2) {
      throw new Error(
        'Application did not provide required moisturizer products (Aloe and Almond)'
      );
    }

    return prices;
  }

  async buySunscreens(): Promise<number[]> {
    const prices: number[] = [];

    const spf50 = await this.addCheapestProductByRule(/spf\s*-?\s*50/i);
    if (spf50 !== null) prices.push(spf50);

    const spf30 = await this.addCheapestProductByRule(/spf\s*-?\s*30/i);
    if (spf30 !== null) prices.push(spf30);

    if (prices.length !== 2) {
      throw new Error(
        'Application did not provide required sunscreen products (SPF-50 and SPF-30)'
      );
    }

    return prices;
  }

  async goToCart() {
    await this.locators.cartButton.click();
  }
}
