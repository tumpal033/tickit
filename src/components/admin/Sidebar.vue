<script setup lang="ts">
import { useAuthStore } from "@/stores/auth";
const authStore = useAuthStore();
const { logout } = authStore;

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["close"]);

const handleLogout = async () => {
  await logout();
};
</script>

<template>
  <!-- Backdrop for mobile -->
  <div
    v-if="isOpen"
    @click="emit('close')"
    class="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
  ></div>

  <!-- Sidebar -->
  <aside
    class="bg-white shadow-lg transition-transform duration-300 ease-in-out fixed inset-y-0 left-0 z-50 md:relative md:translate-x-0 w-64 flex-shrink-0"
    :class="isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'"
  >
    <div class="p-6 border-b border-gray-100 flex justify-between items-center">
      <h1 class="text-2xl font-bold text-blue-600 flex items-center">
        <i data-feather="cpu" class="w-8 h-8 mr-2"></i>
        TickIT
      </h1>
      <button
        @click="emit('close')"
        class="md:hidden text-gray-500 hover:text-gray-700"
      >
        <i data-feather="x" class="w-6 h-6"></i>
      </button>
    </div>
    <nav class="mt-6">
      <RouterLink
        :to="{ name: 'admin.dashboard' }"
        class="flex items-center px-6 py-3 text-gray-600 hover:bg-gray-50 hover:border-l-4 hover:border-gray-200"
        :class="{
          'bg-blue-50 border-l-4 border-blue-600':
            $route.name === 'admin.dashboard',
        }"
      >
        <i data-feather="home" class="w-5 h-5 mr-3"></i>
        Dashboard
      </RouterLink>
      <RouterLink
        :to="{ name: 'admin.ticket' }"
        class="flex items-center px-6 py-3 text-gray-600 hover:bg-gray-50 hover:border-l-4 hover:border-gray-200"
        :class="{
          'bg-blue-50 border-l-4 border-blue-600':
            $route.name === 'admin.ticket',
        }"
      >
        <i data-feather="tag" class="w-5 h-5 mr-3"></i>
        Tiket
      </RouterLink>
      <a
        @click="handleLogout"
        class="flex items-center px-6 py-3 text-gray-600 hover:bg-gray-50 hover:border-l-4 hover:border-gray-200 mt-6"
      >
        <i data-feather="log-out" class="w-5 h-5 mr-3"></i>
        Logout
      </a>
    </nav>
  </aside>
</template>
