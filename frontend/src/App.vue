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
  <main class="min-h-screen bg-neutral-50 text-neutral-900 font-sans p-6 sm:p-12 selection:bg-indigo-100 selection:text-indigo-900">
    <div class="max-w-2xl mx-auto space-y-10">
      <header class="text-center space-y-3">
        <h1 class="text-5xl font-extrabold tracking-tight text-neutral-900 drop-shadow-sm">Todos</h1>
        <p class="text-neutral-500 font-medium tracking-wide">Organize your work and private life</p>
      </header>

      <nav aria-label="Todo categories" class="flex p-1.5 space-x-2 bg-neutral-200/60 rounded-2xl backdrop-blur-sm shadow-inner">
        <button
          type="button"
          aria-label="Show work todos"
          :aria-pressed="activeCategory === 'work'"
          @click="activeCategory = 'work'"
          class="w-full rounded-xl py-3 text-sm font-semibold leading-5 transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          :class="activeCategory === 'work' ? 'bg-white text-indigo-700 shadow-md transform scale-[1.02]' : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-200/50'"
        >
          Work
        </button>
        <button
          type="button"
          aria-label="Show private todos"
          :aria-pressed="activeCategory === 'private'"
          @click="activeCategory = 'private'"
          class="w-full rounded-xl py-3 text-sm font-semibold leading-5 transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          :class="activeCategory === 'private' ? 'bg-white text-indigo-700 shadow-md transform scale-[1.02]' : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-200/50'"
        >
          Private
        </button>
      </nav>

      <div class="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 border border-neutral-100 p-8 transform transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-100/60">
        <form @submit.prevent="addTodo" class="space-y-6">
          <div class="flex flex-col sm:flex-row gap-6">
            <label class="flex-1 space-y-2 group">
              <span class="text-sm font-bold text-neutral-700 uppercase tracking-wider group-focus-within:text-indigo-600 transition-colors">Todo</span>
              <input 
                v-model="title" 
                name="title" 
                placeholder="What needs to be done?"
                class="w-full rounded-xl border-2 border-neutral-200 px-5 py-3 text-neutral-900 placeholder:text-neutral-400 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all bg-neutral-50 focus:bg-white"
                required
              />
            </label>

            <label class="sm:w-56 space-y-2 group">
              <span class="text-sm font-bold text-neutral-700 uppercase tracking-wider group-focus-within:text-indigo-600 transition-colors">Deadline</span>
              <input 
                v-model="deadline" 
                name="deadline" 
                type="date" 
                class="w-full rounded-xl border-2 border-neutral-200 px-5 py-3 text-neutral-900 focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all bg-neutral-50 focus:bg-white"
                required
              />
            </label>
          </div>

          <button 
            type="submit"
            class="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold py-3 px-8 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-600/30"
          >
            Add todo
          </button>
        </form>
      </div>

      <div class="space-y-6">
        <h2 class="text-xl font-bold text-neutral-800 flex items-center justify-between px-2">
          <span>{{ activeCategory === 'work' ? 'Work Tasks' : 'Private Tasks' }}</span>
          <span class="text-sm font-bold text-indigo-700 bg-indigo-100 px-3 py-1 rounded-full shadow-inner">{{ visibleTodos.length }}</span>
        </h2>
        
        <ul v-if="visibleTodos.length > 0" class="space-y-4">
          <li 
            v-for="todo in visibleTodos" 
            :key="todo.id"
            class="group flex flex-col sm:flex-row sm:items-center justify-between bg-white p-5 rounded-2xl border border-neutral-100 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all duration-300 transform hover:-translate-y-1 gap-4"
          >
            <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 flex-1">
              <span class="text-lg font-medium text-neutral-900">{{ todo.title }}</span>
              <span class="inline-flex items-center text-xs font-bold px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-100 w-fit">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 mr-1.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd" />
                </svg>
                Due {{ todo.deadline }}
              </span>
            </div>
            
            <button 
              type="button" 
              :aria-label="`Remove ${todo.title}`" 
              @click="removeTodo(todo)"
              class="text-neutral-400 hover:text-red-600 hover:bg-red-50 p-2.5 rounded-xl transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-red-500/20 sm:opacity-0 sm:group-hover:opacity-100 self-end sm:self-auto"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
              </svg>
              <span class="sr-only">Remove</span>
            </button>
          </li>
        </ul>
        
        <div v-else class="text-center py-16 bg-neutral-50 rounded-3xl border-2 border-neutral-200 border-dashed">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neutral-100 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p class="text-lg font-medium text-neutral-600">All caught up!</p>
          <p class="text-neutral-400 mt-1">No tasks in this category.</p>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped></style>