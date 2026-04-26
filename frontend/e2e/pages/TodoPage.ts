import { expect, type Locator, type Page } from '@playwright/test'

type Category = 'work' | 'private'

export class TodoPage {
  private readonly titleInput: Locator
  private readonly deadlineInput: Locator
  private readonly addButton: Locator

  constructor(private readonly page: Page) {
    this.titleInput = page.getByRole('textbox', { name: 'Todo' })
    this.deadlineInput = page.getByLabel('Deadline', { exact: true })
    this.addButton = page.getByRole('button', { name: 'Add todo' })
  }

  async open() {
    await this.page.goto('/')
  }

  async show(category: Category) {
    await this.page.getByRole('button', { name: `Show ${category} todos` }).click()
  }

  async addTodo(title: string, deadline: string) {
    await this.titleInput.fill(title)
    await this.deadlineInput.fill(deadline)
    await this.addButton.click()
  }

  async removeTodo(title: string) {
    await this.page.getByRole('button', { name: `Remove ${title}` }).click()
  }

  async expectTodoVisible(title: string, deadline: string) {
    const item = this.page.getByRole('listitem').filter({ hasText: title })

    await expect(item).toBeVisible()
    await expect(item).toContainText(`Due ${deadline}`)
  }

  async expectTodoHidden(title: string) {
    await expect(this.page.getByRole('listitem').filter({ hasText: title })).toBeHidden()
  }
}
