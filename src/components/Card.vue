<script setup>
defineProps({
  bg: String,
})
</script>
<template>
  <div :class="`${bg} p-6 rounded-lg shadow-md`">
    <slot />
  </div>
</template>
