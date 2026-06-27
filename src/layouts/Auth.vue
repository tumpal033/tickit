<script setup>
import feather from 'feather-icons';
import { onMounted } from 'vue';

const props = defineProps({
    title: {
        type: String,
        required: true
    }
})
onMounted(() => {
    feather.replace();
});
</script>
<template>
    <div class="bg-gray-50 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-md w-full space-y-8">
            <div class="text-center">
                <div class="flex justify-center items-center">
                    <i data-feather="cpu" class="w-12 h-12 text-blue-600 mr-2"></i>
                    <h2 class="text-3xl font-bold text-gray-900"> TickIT</h2>
                </div>
                <p class="mt-2 text-sm text-gray-600">{{ title }}</p>
            </div>

            <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
                <router-view></router-view>
            </div>
        </div>
    </div>
</template>