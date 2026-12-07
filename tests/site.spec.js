import { test, expect } from '@playwright/test';
import os from 'node:os';
import path from 'node:path';
import { mkdir } from 'node:fs/promises';

const review = path.join(os.tmpdir(), 'elite-beauty-studio-review');
async function ready(page) {
  await page.goto('./');
  await expect(page).toHaveTitle(/Elite Beauty Studio/);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(img => img.decode().catch(() => {})));
    await Promise.all([...new Set([...document.querySelectorAll('svg image')].map(img => img.href.baseVal))].map(src => new Promise((resolve,reject) => {
      const image = new Image(); image.onload = resolve; image.onerror = reject; image.src = src;
    })));
    await Promise.all([...new Set([...document.querySelectorAll('.photo')].map(el => getComputedStyle(el).backgroundImage.match(/url\("?([^"\)]+)/)?.[1]).filter(Boolean))].map(src => new Promise((resolve,reject) => {
      const image = new Image(); image.onload = resolve; image.onerror = reject; image.src = src;
    })));
  });
}
test.beforeAll(async () => mkdir(review, { recursive: true }));

for (const width of [390, 768, 1440]) {
  test(`layout, resources and navigation at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    page.on('requestfailed', req => errors.push(`${req.url()}: ${req.failure()?.errorText}`));
    page.on('response', res => { if (res.status() >= 400) errors.push(`${res.status()}: ${res.url()}`); });
    await ready(page);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await page.evaluate(() => [...document.images].every(img => img.complete && img.naturalWidth > 0))).toBe(true);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.locator('h1')).toHaveCount(1);
    await page.screenshot({ path: path.join(review, `hero-${width}.png`) });
    await page.screenshot({ path: path.join(review, `page-${width}.png`), fullPage: true });
    if (width === 390) {
      await page.getByRole('button', { name: 'Open menu' }).click();
      await expect(page.locator('#navigation')).toBeVisible();
      await page.screenshot({ path: path.join(review, 'mobile-menu.png') });
      await page.keyboard.press('Escape');
      await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
      await page.getByRole('button', { name: 'Open menu' }).click();
    }
    await page.locator('#navigation').getByRole('link', { name: 'Treatments', exact: true }).click();
    await expect(page).toHaveURL(/#services$/);
    await page.waitForTimeout(600);
    const top = await page.locator('#services').evaluate(el => el.getBoundingClientRect().top);
    const headerBottom = await page.locator('header').evaluate(el => el.getBoundingClientRect().bottom);
    expect(top).toBeGreaterThanOrEqual(headerBottom - 2);
    if (width === 390) await expect(page.locator('#navigation')).toBeHidden();
    expect(errors).toEqual([]);
  });
}

test('all treatment routes, keyboard containment, closing and focus restoration', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await ready(page);
  const trigger = page.getByRole('button', { name: 'Find your treatment' });
  await trigger.click();
  const dialog = page.locator('#booking-dialog');
  await expect(dialog).toBeVisible();
  const routes = [
    ['Hair', 'WhatsApp Ana', 'https://wa.me/447586695498'],
    ['Nails', 'WhatsApp nails', 'https://wa.me/447396999733'],
    ['Lashes & brows', 'WhatsApp Julie', 'https://wa.me/447307655101'],
    ['Permanent make-up', 'WhatsApp Anisa', 'https://wa.me/447832432330'],
    ['Waxing & beauty', 'Book online', 'https://elitebeautystudio.bookinbeautiful.com/']
  ];
  for (const [label, action, href] of routes) {
    await dialog.getByRole('button', { name: label, exact: true }).click();
    await expect(dialog.getByRole('link', { name: `${action} (opens in a new tab)`, exact: true })).toHaveAttribute('href', href);
    await expect(dialog.getByRole('button', { name: label, exact: true })).toHaveAttribute('aria-pressed', 'true');
  }
  await dialog.getByRole('button', { name: 'Hair', exact: true }).click();
  await page.screenshot({ path: path.join(review, 'mobile-booking.png') });
  for (let i = 0; i < 13; i++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('#booking-dialog'))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
  await page.getByRole('button', { name: /Permanent make-up Explore/ }).click();
  await expect(dialog.getByRole('link', { name: /WhatsApp Anisa/ })).toBeVisible();
  await dialog.getByRole('button', { name: 'Close booking chooser' }).click();
});

test('enquiry validation, preview, edit and clipboard never send requests', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 390, height: 900 });
  await ready(page);
  const requests = [];
  page.on('request', request => { if (request.method() !== 'GET' || !request.url().startsWith('http://127.0.0.1:4318/')) requests.push(request.url()); });
  await page.getByRole('button', { name: 'Plan a treatment enquiry' }).click();
  const dialog = page.locator('#enquiry-dialog');
  await dialog.getByRole('button', { name: 'Preview my enquiry' }).click();
  await expect(page.locator('#enquiry-preview')).toBeHidden();
  await expect(page.locator('#enquiry-service')).toBeFocused();
  await page.locator('#enquiry-service').selectOption('pmu');
  await page.locator('#enquiry-specialist').selectOption('Anisa');
  await page.getByLabel('Desired look').fill('   ');
  await dialog.getByRole('button', { name: 'Preview my enquiry' }).click();
  expect(await page.getByLabel('Desired look').evaluate(el => el.validationMessage)).toContain('Please describe');
  await page.getByLabel('Desired look').fill('Soft, natural-looking brows');
  await page.getByLabel('Any questions?').fill('Could we discuss the options first?');
  await page.screenshot({ path: path.join(review, 'mobile-enquiry.png') });
  await dialog.getByRole('button', { name: 'Preview my enquiry' }).click();
  await expect(page.locator('#message-preview')).toHaveValue(/Preferred specialist: Anisa/);
  await expect(dialog.getByText('Nothing has been sent.', { exact: true })).toBeVisible();
  await page.screenshot({ path: path.join(review, 'mobile-enquiry-preview.png') });
  await page.getByRole('button', { name: 'Copy enquiry' }).click();
  await expect(page.locator('#copy-status')).toContainText('Copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Soft, natural-looking brows');
  await page.getByRole('button', { name: 'Edit details' }).click();
  await expect(page.getByLabel('Desired look')).toHaveValue('Soft, natural-looking brows');
  await page.locator('#enquiry-service').selectOption('lashes');
  await expect(page.locator('#enquiry-specialist option')).toHaveText(['No preference', 'Julie']);
  await page.keyboard.press('Escape');
  expect(requests).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
});

test('gallery opens and closes, reduced motion and keyboard skip link', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  for (const name of ['View forest-green nail art', 'View brow and lash detail', 'View pearlescent nail detail']) {
    const trigger = page.getByRole('button', { name });
    await trigger.click();
    await expect(page.locator('#gallery-dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
  }
});
