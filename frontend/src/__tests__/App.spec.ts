import { afterEach, describe, expect, it, vi } from 'vitest'

import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import App from '../App.vue'

const flushPromises = () => new Promise((resolve) => setTimeout(resolve, 0))

describe('App', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('lets a user add a work todo with a deadline', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(JSON.stringify([]), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: 'todo-1',
            title: 'Prepare sprint planning',
            category: 'work',
            deadline: '2026-05-01',
          }),
          { status: 201, headers: { 'Content-Type': 'application/json' } },
        ),
      )

    const wrapper = mount(App)

    await flushPromises()
    await nextTick()

    await wrapper.get('input[name="title"]').setValue('Prepare sprint planning')
    await wrapper.get('input[name="deadline"]').setValue('2026-05-01')
    await wrapper.get('form').trigger('submit')
    await flushPromises()
    await nextTick()

    expect(fetchMock).toHaveBeenNthCalledWith(1, '/todos')
    expect(fetchMock).toHaveBeenNthCalledWith(2, '/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Prepare sprint planning',
        category: 'work',
        deadline: '2026-05-01',
      }),
    })
    expect(wrapper.text()).toContain('Prepare sprint planning')
    expect(wrapper.text()).toContain('Due 2026-05-01')
  })

  it('displays existing work todos when it mounts', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify([
          {
            id: 'todo-1',
            title: 'Review roadmap',
            category: 'work',
            deadline: '2026-05-01',
          },
        ]),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    )

    const wrapper = mount(App)

    await flushPromises()
    await nextTick()

    expect(wrapper.text()).toContain('Review roadmap')
    expect(wrapper.text()).toContain('Due 2026-05-01')
  })

  it('lets a user remove a todo', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(JSON.stringify([]), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: 'todo-1',
            title: 'Archive notes',
            category: 'work',
            deadline: '2026-05-02',
          }),
          { status: 201, headers: { 'Content-Type': 'application/json' } },
        ),
      )
      .mockResolvedValueOnce(new Response(null, { status: 204 }))

    const wrapper = mount(App)

    await flushPromises()
    await nextTick()

    await wrapper.get('input[name="title"]').setValue('Archive notes')
    await wrapper.get('input[name="deadline"]').setValue('2026-05-02')
    await wrapper.get('form').trigger('submit')
    await flushPromises()
    await nextTick()

    await wrapper.get('button[aria-label="Remove Archive notes"]').trigger('click')
    await flushPromises()
    await nextTick()

    expect(fetchMock).toHaveBeenNthCalledWith(1, '/todos')
    expect(fetchMock).toHaveBeenLastCalledWith('/todos/todo-1', { method: 'DELETE' })
    expect(wrapper.text()).not.toContain('Archive notes')
  })

  it('uses Work and Private tabs to choose and filter todo category', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(JSON.stringify([]), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            id: 'todo-2',
            title: 'Buy groceries',
            category: 'private',
            deadline: '2026-05-03',
          }),
          { status: 201, headers: { 'Content-Type': 'application/json' } },
        ),
      )

    const wrapper = mount(App)

    await flushPromises()
    await nextTick()

    await wrapper.get('button[aria-label="Show private todos"]').trigger('click')
    await wrapper.get('input[name="title"]').setValue('Buy groceries')
    await wrapper.get('input[name="deadline"]').setValue('2026-05-03')
    await wrapper.get('form').trigger('submit')
    await flushPromises()
    await nextTick()

    expect(fetchMock).toHaveBeenNthCalledWith(1, '/todos')
    expect(fetchMock).toHaveBeenNthCalledWith(2, '/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: 'Buy groceries',
        category: 'private',
        deadline: '2026-05-03',
      }),
    })
    expect(wrapper.text()).toContain('Buy groceries')

    await wrapper.get('button[aria-label="Show work todos"]').trigger('click')

    expect(wrapper.text()).not.toContain('Buy groceries')
  })

  it('summarizes the selected category and shows a helpful empty state', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify([
          {
            id: 'todo-1',
            title: 'Review roadmap',
            category: 'work',
            deadline: '2026-05-01',
          },
        ]),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    )

    const wrapper = mount(App)

    await flushPromises()
    await nextTick()

    expect(wrapper.text()).toContain('Work Tasks')
    expect(wrapper.text()).toContain('1')

    await wrapper.get('button[aria-label="Show private todos"]').trigger('click')

    expect(wrapper.text()).toContain('Private Tasks')
    expect(wrapper.text()).toContain('All caught up!')
    expect(wrapper.text()).toContain('No tasks in this category.')
  })
})
