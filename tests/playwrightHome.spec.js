import { test, expect } from '@playwright/test';
import { waitForSeconds } from '../utils/waitHelper';
import { normalizeText } from '../utils/textUtils';
import { logInfo } from '../utils/logger';
import { PlaywrightHomePage } from '../pages/PlaywrightHomePage';

test('Playwright demo test with POM and utils', async ({ page }) => {
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle("Google");

  // Use wait helper
  await waitForSeconds(3);

  const playwrightHomePage = new PlaywrightHomePage(page);
  await playwrightHomePage.goto();
  await playwrightHomePage.clickGetStarted();

  const headerText = await playwrightHomePage.verifyHeader();

  // Use text formatter
  const cleanText = normalizeText(headerText);
  // Log output with logger
  logInfo(`Extracted and normalized header text: ${cleanText}`);

  await playwrightHomePage.hoverOnHeading();
  await playwrightHomePage.clickHashLink();

  await page.pause();
});
