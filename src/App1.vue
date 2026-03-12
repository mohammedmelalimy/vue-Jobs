<script>
export default {
  data() {
    return {
      name: 'shehab gamal eldeen',
      status: 'active',
      tasks: ['tasks1', 'tasks2', 'tasks3'],
      link: 'https://www.linkedin.com/feed/',
    }
  },
  methods: {
    toggleStatus() {
      if (this.status == 'active') {
        this.status = 'pending'
      } else {
        this.status = 'active'
      }
    },
  },
}
</script>

<template>
  <h1>{{ name }}</h1>
  <p v-if="status == 'active'">he is active</p>
  <p v-else-if="status == 'pending'">he is pending</p>
  <p v-else>else</p>

  <ul>
    <li v-for="task in tasks">{{ task }}</li>
  </ul>

  <a :href="link">link</a>
  <!-- <a v-bind:href="link">link</a> -->
  <br />

  <button @click="toggleStatus">toggleStatus</button>
  <!-- <button v-on:click="toggleStatus">toggleStatus</button> -->
</template>

<style>
/* * {
  margin: 50px;
} */
</style>
