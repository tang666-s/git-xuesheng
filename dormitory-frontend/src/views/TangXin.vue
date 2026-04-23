<template>
  <div class="todo-app">
    <h1>我的待办事项</h1>

    <!-- 输入新待办 -->
    <div class="add-todo">
      <input
        v-model="newTodo"
        @keyup.enter="addTodo"
        placeholder="输入新的待办..."
      />
      <button @click="addTodo">添加</button>
    </div>

    <!-- 待办列表 -->
    <ul v-if="todos.length">
      <li v-for="todo in todos" :key="todo.id" :class="{ completed: todo.completed }">
        <input
          type="checkbox"
          v-model="todo.completed"
        />
        <span>{{ todo.text }}</span>
        <button @click="removeTodo(todo.id)">删除</button>
      </li>
    </ul>
    <p v-else class="empty-message">暂无待办，添加一条吧！</p>

    <!-- 统计信息 -->
    <div class="stats" v-if="todos.length">
      <p>已完成：{{ completedCount }} / 总数：{{ todos.length }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// 定义响应式数据
const newTodo = ref('')
const todos = ref([
  { id: 1, text: '学习 Vue 3', completed: false },
  { id: 2, text: '写一个示例页面', completed: true }
])

// 添加待办
const addTodo = () => {
  const trimmed = newTodo.value.trim()
  if (!trimmed) return

  todos.value.push({
    id: Date.now(), // 简单用时间戳作为唯一 id
    text: trimmed,
    completed: false
  })
  newTodo.value = ''
}

// 删除待办
const removeTodo = (id) => {
  todos.value = todos.value.filter(todo => todo.id !== id)
}

// 计算已完成数量
const completedCount = computed(() => {
  return todos.value.filter(todo => todo.completed).length
})
</script>

<style scoped>
.todo-app {
  max-width: 400px;
  margin: 2rem auto;
  padding: 1.5rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-family: Arial, sans-serif;
}

.add-todo {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.add-todo input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.add-todo button {
  padding: 0.5rem 1rem;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.add-todo button:hover {
  background-color: #369f6c;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
}

li.completed span {
  text-decoration: line-through;
  color: #999;
}

li button {
  margin-left: auto;
  padding: 0.2rem 0.6rem;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

li button:hover {
  background-color: #e04f4f;
}

.empty-message {
  color: #999;
  text-align: center;
}

.stats {
  margin-top: 1rem;
  font-size: 0.9rem;
  color: #666;
}
</style>