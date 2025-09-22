import { expect } from '@playwright/test';

export class PlaywrightHomePage {
  constructor(page) {
    this.page = page;
    this.getStartedButton = page.locator('.getStarted_Sjon');
    this.header = page.locator('.hero__title.heroTitle_ohkl');
    this.heading = page.locator('h1').first();
    this.hashLink = page.locator('.hash-link').first();
  }

  async goto() {
    await this.page.goto('https://playwright.dev/');
  }

  async clickGetStarted() {
    await this.getStartedButton.click();
  }

  async verifyHeader() {
    await expect(this.header).toBeVisible();
    return await this.header.textContent();
  }

  async hoverOnHeading() {
    await this.heading.hover();
  }

  async clickHashLink() {
    await this.hashLink.click();
  }
}
