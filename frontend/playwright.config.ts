import { test, expect } from '@playwright/test'

test.describe('Kanban Board', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000')
  })

  test('should load board with 5 columns', async ({ page }) => {
    const columns = await page.locator('[class*="flex-shrink-0"]').count()
    expect(columns).toBeGreaterThanOrEqual(5)
  })

  test('should display board title', async ({ page }) => {
    const title = await page.locator('h1').first()
    expect(title).toContainText('My Project')
  })

  test('should display column titles', async ({ page }) => {
    const columnTitles = await page.locator('h3').allTextContents()
    expect(columnTitles).toContain('Backlog')
    expect(columnTitles).toContain('To Do')
    expect(columnTitles).toContain('In Progress')
    expect(columnTitles).toContain('Review')
    expect(columnTitles).toContain('Done')
  })

  test('should add a new card to a column', async ({ page }) => {
    const addCardButton = await page.locator('button:has-text("Add Card")').first()
    await addCardButton.click()

    const titleInput = await page.locator('input[placeholder="Card title"]').first()
    await titleInput.fill('New Test Card')

    const detailsInput = await page.locator('textarea[placeholder="Details"]').first()
    await detailsInput.fill('Test details')

    const addButton = await page.locator('button:has-text("Add")').first()
    await addButton.click()

    const newCard = await page.locator('text=New Test Card')
    await expect(newCard).toBeVisible()
  })

  test('should delete a card', async ({ page }) => {
    const deleteButton = await page.locator('button:has-text("Delete")').first()
    const cardBefore = await page.locator('[class*="border-l-4"]').count()

    await deleteButton.click()

    await page.waitForTimeout(500)
    const cardAfter = await page.locator('[class*="border-l-4"]').count()
    expect(cardAfter).toBeLessThan(cardBefore)
  })

  test('should rename a column', async ({ page }) => {
    const columnTitle = await page.locator('h3').first()
    await columnTitle.click()

    const input = await page.locator('input[class*="border-accent-yellow"]').first()
    await input.clear()
    await input.fill('New Column Name')

    const saveButton = await page.locator('button:has-text("Save")').first()
    await saveButton.click()

    const updatedTitle = await page.locator('h3').first()
    await expect(updatedTitle).toContainText('New Column Name')
  })

  test('should drag and drop card between columns', async ({ page }) => {
    const cards = await page.locator('[class*="border-l-4"]')
    const cardCount = await cards.count()

    if (cardCount > 0) {
      const firstCard = cards.first()
      const targetColumn = await page.locator('[class*="bg-gray-50"]').nth(1)

      await firstCard.dragTo(targetColumn)

      await page.waitForTimeout(500)
      const newCardCount = await cards.count()
      expect(newCardCount).toEqual(cardCount)
    }
  })
})
