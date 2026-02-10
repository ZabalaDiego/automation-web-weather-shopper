import { Page } from '@playwright/test';
import { HomeLocators } from '../locators/home.locators';

export class HomePage {
  private readonly locators;

  constructor(private readonly page: Page) {
    this.locators = HomeLocators(page);
  }

    async open() {
      await this.page.goto('/');
    }

  async getTemperature(): Promise<number> {
    const text = await this.locators.temperature.textContent();
    return Number(text?.replace(/\D/g, ''));
  }

  async shopBasedOnTemperature(temp: number): Promise<'moisturizers' | 'sunscreens'> {
    if (temp < 19) {
      await this.locators.buyMoisturizersButton.click();
      return 'moisturizers';
    }

    if (temp > 34) {
      await this.locators.buySunscreensButton.click();
      return 'sunscreens';
    }

    throw new Error(`Temperature ${temp}°C does not require shopping`);
  }
}
