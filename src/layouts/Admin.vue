<script setup>
import { ref } from "vue";
import Sidebar from "@/components/admin/Sidebar.vue";
import { useAuthStore } from "@/stores/auth";
import { storeToRefs } from "pinia";
const authStore = useAuthStore();
const { user } = storeToRefs(authStore);
const { logout } = authStore;
const showUserMenu = ref(false);
const isSidebarOpen = ref(false);

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value;
};
const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};
const handleLogout = async () => {
  await logout();
};
</script>

<template>
  <div class="flex h-screen">
    <!-- Sidebar -->
    <Sidebar :is-open="isSidebarOpen" @close="isSidebarOpen = false" />

    <!-- Main Content -->
    <main class="flex-1 overflow-x-hidden overflow-y-auto">
      <!-- Topbar -->
      <div class="bg-white shadow-sm sticky top-0 z-10">
        <div class="flex items-center justify-between px-4 md:px-6 py-4">
          <div class="flex items-center">
            <button
              @click="toggleSidebar"
              class="mr-4 text-gray-600 hover:text-gray-800 md:hidden focus:outline-none"
            >
              <i data-feather="menu" class="w-6 h-6"></i>
            </button>
            <h2 class="text-xl font-semibold text-gray-800">
              {{ $route.meta.title }}
            </h2>
          </div>
          <div class="flex items-center space-x-2 md:space-x-4">
            <button
              class="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full"
            >
              <i data-feather="bell" class="w-6 h-6"></i>
              <span
                class="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"
              ></span>
            </button>
            <div class="relative">
              <!-- Tombol Profil -->
              <button
                @click="toggleUserMenu()"
                class="flex items-center bg-gray-50 px-4 py-2 rounded-full hover:bg-gray-100"
              >
                <!-- Avatar dinamis -->
                <img
                  :src="`https://ui-avatars.com/api/?name=${user?.name}&background=0D8ABC&color=fff`"
                  alt="Profile"
                  class="w-8 h-8 rounded-full"
                />
                <!-- Nama user dinamis -->
                <span class="ml-2 text-sm font-medium text-gray-700">{{
                  user?.name
                }}</span>
                <i
                  data-feather="chevron-down"
                  class="w-4 h-4 ml-2 text-gray-500"
                ></i>
              </button>

              <!-- Dropdown Menu -->
              <div
                v-show="showUserMenu"
                class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50"
              >
                <router-link
                  :to="{ name: 'admin.profile' }"
                  class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  @click="showUserMenu = false"
                >
                  Profil
                </router-link>
                <div class="border-t border-gray-100 my-1"></div>
                <a
                  href="#"
                  @click="handleLogout"
                  class="block px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                >
                  Keluar
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="p-6 space-y-6">
        <router-view></router-view>
      </div>
    </main>
  </div>
</template>
