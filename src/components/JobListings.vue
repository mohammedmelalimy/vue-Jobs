<script setup>
import { onMounted, ref, reactive } from 'vue';
import JobCard from './JobCard.vue';
import instance from '@/axiosConfig/instance';
import { VueSpinner } from 'vue3-spinners';

defineProps({
  limit: Number
});

const state = reactive({
  jobs: [],
  isLoading: true
});

onMounted(async () => {
  try {
    const response = await instance.get('/jobs');
    state.jobs = response.data;
  } catch (error) {
    console.log(error);
  } finally {
    state.isLoading = false;
  }
});
</script>

<template>
  <div v-if="state.isLoading" class="flex justify-center items-center">
    <VueSpinner class="text-6xl text-green-500" />
  </div>
  <section v-else class="bg-green-50 px-4 py-10">
    <div class="container-xl lg:container m-auto">
      <h2 class="text-3xl font-bold text-green-500 mb-6 text-center">Browse Jobs</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <JobCard v-for="job in state.jobs.slice(0, limit)" :key="job.id" :job="job" />
      </div>
    </div>
  </section>
</template>
