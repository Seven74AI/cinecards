import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { openHand } from './hand.ts';

const ids = 'cinecards.films';

test('choose the films of a game, and both players see them in the waiting room (story 9.3)', async ({ page }) => {
  await page.goto('/');
  const line = page.locator('.film-line');
  await expect(line).toContainText(/tous \(\d+\) · \d+ cartes/);

  await line.getByRole('button', { name: 'Changer' }).click();
  const sheet = page.getByRole('dialog', { name: 'Films de la partie' });
  const ok = sheet.getByRole('button', { name: 'Valider' });

  // one small film is not enough to play
  await sheet.getByLabel('Chercher un film').fill('asterix');
  await expect(sheet.locator('.deck-frow2')).toHaveCount(1);
  await sheet.locator('.deck-frow2').click();
  await expect(sheet.getByRole('alert')).toContainText('au moins 40 cartes');
  await expect(ok).toBeDisabled();

  await sheet.getByLabel('Chercher un film').fill('');
  await sheet.locator('.deck-frow2', { hasText: 'Die Hard' }).click();
  await sheet.locator('.deck-frow2', { hasText: 'Casper' }).click();
  await expect(sheet.getByRole('status')).toContainText('3 films');
  await ok.click();
  await expect(sheet).toHaveCount(0);
  await expect(line).toContainText(/3 films · \d+ cartes/);

  // remembered on this device, and shown in the online waiting room
  await page.reload();
  await expect(line).toContainText('3 films');
  await page.getByRole('tab', { name: 'En ligne' }).click();
  await page.getByRole('button', { name: 'Créer un duel et inviter' }).click();
  await expect(page.locator('.lobby-films')).toContainText('Casper');
  await expect(page.locator('.lobby-films')).toContainText('Die Hard');
  await page.getByRole('button', { name: 'Annuler' }).click();

  await line.getByRole('button', { name: 'Changer' }).click();
  await sheet.getByRole('button', { name: 'Tous les films' }).click();
  await expect(line).toContainText('tous (');
  expect(await page.evaluate((k) => localStorage.getItem(k), ids)).toBeNull();
});

test('a local duel only draws cards of the chosen films (story 9.3)', async ({ page }) => {
  await page.addInitScript((k) => localStorage.setItem(k, JSON.stringify(['casper', 'die-hard'])), ids);
  await page.goto('/');
  await expect(page.locator('.film-line')).toContainText('2 films');
  await page.getByRole('button', { name: 'S’entraîner contre le Grimoire' }).click();
  await expect(page.locator('.table')).toBeVisible();
  await openHand(page);
  const names = ['casper', 'die-hard'].flatMap((set) => (JSON.parse(readFileSync(`content/sets/${set}.json`, 'utf8')) as { cards: { name: string }[] }).cards.map((c) => c.name));
  const hand = page.locator('.hand .card');
  await expect(hand.first()).toBeVisible();
  const labels = await hand.evaluateAll((els) => els.map((e) => e.getAttribute('aria-label') ?? ''));
  expect(labels.length).toBeGreaterThan(3);
  for (const label of labels) expect(names.some((n) => label.startsWith(n)), label).toBe(true);
});
