const { test, expect } = require('@playwright/test');
const path = require('path');

const DASHBOARD_URL = `file:///${path.join(__dirname, '..', 'app', 'dashboard.html').replace(/\\/g, '/')}`;
const API_PATTERN = '**/api/accounts';

test.describe('Playwright Network Mocking & UI Resilience Suite', () => {
  test('MOCK-01 - Should render mocked accounts payload (Happy Path)', async ({ page }) => {
    await page.route(API_PATTERN, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([
          { id: 1001, type: 'CHECKING', balance: '1500.00' },
          { id: 1002, type: 'SAVINGS', balance: '8200.50' }
        ])
      });
    });

    await page.goto(DASHBOARD_URL);
    await expect(page.locator('#accounts-list li')).toHaveCount(2);
    await expect(page.locator('#accounts-list')).toContainText('CHECKING #1001 — $1500.00');
    await expect(page.locator('#accounts-list')).toContainText('SAVINGS #1002 — $8200.50');
  });

  test('MOCK-02 - Should display graceful error alert on HTTP 500 failure', async ({ page }) => {
    await page.route(API_PATTERN, async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal Server Error' })
      });
    });

    await page.goto(DASHBOARD_URL);
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page.getByRole('alert')).toContainText('HTTP 500');
  });

  test('MOCK-03 - Should handle high network latency and show loading indicator', async ({ page }) => {
    await page.route(API_PATTERN, async (route) => {
      await new Promise((r) => setTimeout(r, 900));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([{ id: 2001, type: 'CREDIT', balance: '3000.00' }])
      });
    });

    await page.goto(DASHBOARD_URL);
    await expect(page.locator('#loading')).toBeVisible();
    await expect(page.locator('#accounts-list li')).toHaveCount(1);
    await expect(page.locator('#loading')).toBeHidden();
  });

  test('MOCK-04 - Should render empty state when API returns an empty array', async ({ page }) => {
    await page.route(API_PATTERN, async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([])
      });
    });

    await page.goto(DASHBOARD_URL);
    await expect(page.locator('#empty')).toBeVisible();
    await expect(page.locator('#accounts-list li')).toHaveCount(0);
  });
});
