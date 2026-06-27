<script setup>
import { useAuthStore } from "@/stores/auth";
import { storeToRefs } from "pinia";
import feather from "feather-icons";
import { onMounted } from "vue";

// Mengambil state 'user' yang baru saja kita simpan di Langkah 1
const authStore = useAuthStore();
const { user } = storeToRefs(authStore);

onMounted(() => {
  feather.replace();
});
</script>

<template>
  <div class="mb-6">
    <RouterLink
      :to="{
        name: user?.role === 'admin' ? 'admin.dashboard' : 'app.dashboard',
      }"
      class="inline-flex items-center text-sm text-gray-600 hover:text-gray-800"
    >
      <i data-feather="arrow-left" class="w-4 h-4 mr-2"></i>
      Kembali ke Dashboard
    </RouterLink>
  </div>

  <div class="max-w-3xl mx-auto py-8 px-4">
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
      <div class="flex items-center space-x-6">
        <!-- Menampilkan Avatar menggunakan layanan UI-Avatars berdasarkan nama -->
        <img
          :src="`https://ui-avatars.com/api/?name=${user?.name}&background=0D8ABC&color=fff&size=128`"
          alt="Profile"
          class="w-24 h-24 rounded-full shadow-sm"
        />

        <div>
          <!-- Data Nama -->
          <h2 class="text-2xl font-bold text-gray-800">{{ user?.name }}</h2>

          <!-- Data Email -->
          <p class="text-gray-500 flex items-center mt-2">
            <i data-feather="mail" class="w-4 h-4 mr-2"></i>
            {{ user?.email }}
          </p>

          <!-- Data Role -->
          <p class="text-gray-500 flex items-center mt-1">
            <i data-feather="briefcase" class="w-4 h-4 mr-2"></i>
            Role:
            <span class="capitalize ml-1 font-medium text-blue-600">{{
              user?.role
            }}</span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
