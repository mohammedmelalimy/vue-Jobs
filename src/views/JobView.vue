<script setup>
import { useRoute } from 'vue-router';

import { onMounted, reactive } from 'vue';
import instance from '@/axiosConfig/instance';
const state = reactive({
  job: null,
  isLoading: true
});
const jobId = useRoute().params.id;
onMounted(async () => {
  try {
    const response = await instance.get(`/jobs/${jobId}`);
    state.job = response.data;
  } catch (error) {
    console.log(error);
  } finally {
    state.isLoading = false;
  }
});
const deleteJob = async () => {
  try {
    const response = await instance.delete(`/jobs/${jobId}`);
    console.log('Job deleted');
  } catch (error) {
    console.log(error);
    console.log('Fail');
  }
};
</script>

<template>
  <section v-if="!state.isLoading">
    <div class="container m-auto py-6 px-6">
      <router-link to="/jobs" class="text-green-500 hover:text-green-600 flex items-center">
        <i class="fas fa-arrow-left mr-2"></i> Back to Job Listings
      </router-link>
    </div>

    <section class="bg-green-50">
      <div class="container m-auto py-10 px-6">
        <div class="grid grid-cols-1 md:grid-cols-70/30 w-full gap-6">
          <!-- Main content -->
          <main>
            <div class="bg-white p-6 rounded-lg shadow-md text-center md:text-left">
              <div class="text-gray-500 mb-4">{{ state.job.type }}</div>
              <h1 class="text-3xl font-bold mb-4">{{ state.job.title }}</h1>
              <div class="text-gray-500 mb-4 flex items-center justify-center md:justify-start">
                <i class="fa-solid fa-location-dot text-lg text-orange-700 mr-2"></i>
                <p class="text-orange-700">{{ state.job.location }}</p>
              </div>
            </div>

            <div class="bg-white p-6 rounded-lg shadow-md mt-6">
              <h3 class="text-green-800 text-lg font-bold mb-6">Description</h3>
              <p class="mb-4">{{ state.job.description }}</p>

              <h3 class="text-green-800 text-lg font-bold mb-2">Salary</h3>
              <p class="mb-4">{{ state.job.salary }}</p>
            </div>
          </main>

          <!-- Sidebar -->
          <aside>
            <div class="bg-white p-6 rounded-lg shadow-md">
              <h3 class="text-xl font-bold mb-6">Company Info</h3>
              <h2 class="text-2xl">{{ state.job.company.name }}</h2>
              <p class="my-2">{{ state.job.company.description }}</p>

              <hr class="my-4" />

              <h3 class="text-xl">Contact Email:</h3>
              <p class="my-2 bg-green-100 p-2 font-bold">{{ state.job.company.contactEmail }}</p>

              <h3 class="text-xl">Contact Phone:</h3>
              <p class="my-2 bg-green-100 p-2 font-bold">{{ state.job.company.contactPhone }}</p>
            </div>

            <div class="bg-white p-6 rounded-lg shadow-md mt-6">
              <h3 class="text-xl font-bold mb-6">Manage Job</h3>
              <router-link
                to="/add-job"
                class="bg-green-500 hover:bg-green-600 text-white text-center font-bold py-2 px-4 rounded-full w-full block mt-4 focus:outline-none focus:shadow-outline"
              >
                Edit Job
              </router-link>
              <router-link
                to="/jobs"
                class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-full w-full block mt-4 focus:outline-none focus:shadow-outline text-center"
                @click="deleteJob"
              >
                Delete Job
              </router-link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </section>

  <section v-else class="py-20 text-center text-gray-500">Loading job details...</section>
</template>
