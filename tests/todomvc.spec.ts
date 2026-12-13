import { expect, test } from '@playwright/test'

test('添加待办并将其标记为完成', async ({ page }) => {
  await page.goto('./')

  const title = '练习 Playwright'
  const newTodo = page.getByPlaceholder('What needs to be done?')
  await newTodo.fill(title)
  await newTodo.press('Enter')

  const todo = page.getByRole('listitem').filter({ hasText: title })
  await expect(todo).toBeVisible()
  const completed = todo.getByRole('checkbox')
  await expect(completed).not.toBeChecked()
  await completed.check()

  await page.getByRole('link', { name: 'Completed', exact: true }).click()
  await expect(todo).toBeVisible()
  await expect(completed).toBeChecked()
})
