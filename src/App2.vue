<script setup>
import { ref, onMounted } from 'vue'
const name = ref('shehab gamal')
const status = ref('active')
const tasks = ref([])
const link = ref('https://www.linkedin.com/feed/')
const newTask = ref('')
</script>

<template>
  <h1>{{ name }}</h1>
  <p v-if="status == 'active'">he is active</p>
  <p v-else-if="status == 'pending'">he is pending</p>
  <p v-else>else</p>

  <ul>
    <li v-for="(task, index) in tasks" :key="task">
      {{ task }}
      <button @click="deleteTask(task)">x</button>
    </li>
  </ul>
  <a :href="link">link</a>
  <br />
  <button @click="toggleStatus">toggleStatus</button>

  <form @submit.prevent="addTask">
    <label for="newTask">new task :</label>
    <input name="newTask" id="newTask" v-model="newTask" />
    <button type="submit">add task</button>
  </form>
</template>

<style>
/* * {
  margin: 50px;
} */
</style>
