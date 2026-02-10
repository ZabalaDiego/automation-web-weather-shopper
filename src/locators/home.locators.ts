import { Page } from '@playwright/test';

export const HomeLocators = (page: Page) => ({
  temperature: page.locator('#temperature'),

  buyMoisturizersButton: page.getByRole('button', {
    name: 'Buy moisturizers',
  }),

  buySunscreensButton: page.getByRole('button', {
    name: 'Buy sunscreens',
  }),
});
