import { expect, test } from '@playwright/test'

import { TodoPage } from './pages/TodoPage'

test('user adds and removes a work todo', async ({ page }) => {
  const todoPage = new TodoPage(page)
  const title = `Prepare sprint plan ${Date.now()}`

  await todoPage.open()
  await todoPage.addTodo(title, '2026-05-01')
  await todoPage.expectTodoVisible(title, '2026-05-01')

  await todoPage.removeTodo(title)
  await todoPage.expectTodoHidden(title)

  const response = await page.request.get('http://127.0.0.1:3000/todos?category=work')
  const todos = (await response.json()) as Array<{ title: string }>

  expect(todos.map((todo) => todo.title)).not.toContain(title)
})

test('user keeps work and private todos in separate tabs', async ({ page }) => {
  const todoPage = new TodoPage(page)
  const workTitle = `Review roadmap ${Date.now()}`
  const privateTitle = `Book weekend trip ${Date.now()}`

  await todoPage.open()
  await todoPage.addTodo(workTitle, '2026-05-02')

  await todoPage.show('private')
  await todoPage.expectTodoHidden(workTitle)
  await todoPage.addTodo(privateTitle, '2026-05-03')
  await todoPage.expectTodoVisible(privateTitle, '2026-05-03')

  await todoPage.show('work')
  await todoPage.expectTodoVisible(workTitle, '2026-05-02')
  await todoPage.expectTodoHidden(privateTitle)
})
