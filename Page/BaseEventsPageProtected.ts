import { Page, Locator,expect } from '@playwright/test';
 
export class BaseEventsPageProtected {
  protected page: Page;
  protected eventCards: Locator;
 
  constructor(page: Page) {
    this.page = page;
    this.eventCards = page.locator('[data-testid="event-card"]');
  }
 
  async navigate(): Promise<void> {
    await this.page.goto('https://eventhub.rahulshettyacademy.com/events');
  }
 
  async getCardCount(): Promise<number> {
    await expect(this.eventCards.last()).toBeVisible()
    return await this.eventCards.count();
  }
}