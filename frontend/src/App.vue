<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

type Category = 'work' | 'private'

interface Todo {
  id: string
  title: string
  category: Category
  deadline: string
}

const activeCategory = ref<Category>('work')
const title = ref('')
const deadline = ref('')
const todos = ref<Todo[]>([])
const visibleTodos = computed(() => todos.value.filter((todo) => todo.category === activeCategory.value))

async function loadTodos() {
  const response = await fetch('/todos')

  todos.value = await response.json()
}

onMounted(loadTodos)

async function addTodo() {
  const response = await fetch('/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: title.value,
      category: activeCategory.value,
      deadline: deadline.value,
    }),
  })

  todos.value.push(await response.json())
  title.value = ''
  deadline.value = ''
}

async function removeTodo(todo: Todo) {
  await fetch(`/todos/${todo.id}`, { method: 'DELETE' })
  todos.value = todos.value.filter((item) => item.id !== todo.id)
}
</script>

<template>
  <main>
    <h1>Todos</h1>

    <nav aria-label="Todo categories">
      <button
        type="button"
        aria-label="Show work todos"
        :aria-pressed="activeCategory === 'work'"
        @click="activeCategory = 'work'"
      >
        Work
      </button>
      <button
        type="button"
        aria-label="Show private todos"
        :aria-pressed="activeCategory === 'private'"
        @click="activeCategory = 'private'"
      >
        Private
      </button>
    </nav>

    <form @submit.prevent="addTodo">
      <label>
        Todo
        <input v-model="title" name="title" />
      </label>

      <label>
        Deadline
        <input v-model="deadline" name="deadline" type="date" />
      </label>

      <button type="submit">Add todo</button>
    </form>

    <ul>
      <li v-for="todo in visibleTodos" :key="todo.id">
        <span>{{ todo.title }}</span>
        <span>Due {{ todo.deadline }}</span>
        <button type="button" :aria-label="`Remove ${todo.title}`" @click="removeTodo(todo)">
          Remove
        </button>
      </li>
    </ul>
  </main>
</template>

<style scoped></style>
