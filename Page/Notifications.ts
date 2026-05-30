import { Page } from '@playwright/test';
import { expect } from '@playwright/test';

export interface Notification {
  verifyMessage(text: string): Promise<void>;
  verifyHidden(): Promise<void>;
  verifyVisibility(): Promise<void>;
}

export class ToastNotification implements Notification {
  constructor(private page: Page) { }

  async verifyMessage(text: string): Promise<void> {
    await expect(this.page.locator('p.leading-snug'))
      .toHaveText(text);
  }

  async verifyHidden(): Promise<void> {
    await expect(this.page.locator('p.leading-snug'))
      .toBeHidden();
  }

  async verifyVisibility(): Promise<void> {
    await expect(this.page.locator('p.leading-snug'))
      .toBeVisible();
  }
}

export class BannerNotification implements Notification {
  constructor(private page: Page) { }

  async verifyMessage(text: string): Promise<void> {
    await expect(this.page.locator('div.items-start.border'))
      .toHaveText(text);
  }

  async verifyHidden(): Promise<void> {
    await expect(this.page.locator('div.items-start.border'))
      .toBeHidden();
  }
  async verifyVisibility(): Promise<void> {
    await expect(this.page.locator('div.items-start.border'))
      .toBeVisible();
  }
}

// In the test — depends only on the interface, not the class
export async function verifyNotification(
  notification: Notification,
  expectedText: string
): Promise<void> {
  if (notification instanceof ToastNotification) {
    await notification.verifyVisibility();
    await notification.verifyMessage(expectedText);
    await notification.verifyHidden();
  }
  else {
    await notification.verifyMessage(expectedText);
    await notification.verifyVisibility();
  }
}