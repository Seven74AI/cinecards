import { expect, test, type Page } from '@playwright/test';

/** Story 15.14: the foe's face-down cards show the back of their hand's cards, mine a mark; a revealed card turns over. */
const beats = (page: Page) => page.evaluate(() => (window.__ccBeats ?? []).filter((b) => b.phase === 'start').map((b) => b.type));

for (const [name, viewport] of [['phone', { width: 390, height: 844 }], ['desktop', { width: 1440, height: 900 }]] as const)
  test.describe(name, () => {
    test.use({ viewport });

    test('face-down cards show their back, mine stay readable, and an attacked one turns over', async ({ page }) => {
      await page.goto('/?scene=cachee');
      await page.waitForSelector('.table');
      const hidden = page.locator('.board.theirs .card.is-unknown');
      await expect(hidden).toHaveCount(1);
      await expect(hidden.locator('.card-name')).toBeHidden();
      await expect(page.locator('.board.mine .card.is-facedown .fd-mark')).toBeVisible();
      await expect(page.locator('.zones .fd-mark')).toHaveCount(1);
      await page.locator('.board.mine .card[aria-label="Topper Harley"]').click();
      if (name === 'phone') await page.getByRole('button', { name: 'Choisir une cible' }).click();
      await hidden.click();
      await expect(page.locator('.board.theirs .card[data-flip]')).toHaveCount(1);
      await expect(page.locator('.board.theirs .card[aria-label="Le Chevalier noir"]')).toBeVisible();
      await expect(page.locator('.card[data-flip]')).toHaveCount(0);
      await expect.poll(() => beats(page)).toContain('damageDealt');
      const b = await beats(page);
      expect(b.indexOf('cardRevealed')).toBeLessThan(b.indexOf('attackDeclared'));
    });

    test('a trap turns over above its slot, then its effect plays', async ({ page }) => {
      await page.goto('/?scene=piege');
      await page.waitForSelector('.table');
      await page.locator('.board.mine .card[aria-label="Topper Harley"]').click();
      if (name === 'phone') await page.getByRole('button', { name: 'Choisir une cible' }).click();
      await page.locator('.board.theirs .card').first().click();
      const ghost = page.locator('.fx-card .card-name');
      await expect(ghost).toHaveText(/Bastien/);
      await expect(page.locator('.fx-card')).toHaveCount(0, { timeout: 5000 });
      const b = await beats(page);
      expect(b.indexOf('cardRevealed')).toBeLessThan(b.indexOf('abilityUsed'));
    });
  });
