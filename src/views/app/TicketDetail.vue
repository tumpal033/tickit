<script setup>
import { onMounted, ref } from "vue";
import { useTicketStore } from "@/stores/ticket";
import { storeToRefs } from "pinia";
import { capitalize } from "lodash";
import { DateTime } from "luxon";
import { useRoute } from "vue-router";
import feather from "feather-icons";

// TODO: Initialize ticket store and get necessary refs
// Hint: Use useTicketStore() and storeToRefs()
const ticketStore = useTicketStore();
const { success, error, loading } = storeToRefs(ticketStore);
const { fetchTicket, createTicketReply } = ticketStore;

const route = useRoute();

const ticket = ref({});
const form = ref({
  content: "",
});

const fetchTicketDetail = async () => {
  const response = await fetchTicket(route.params.code);

  ticket.value = response;
  form.value.status = response.status;
};

const handleSubmit = async () => {
  await createTicketReply(route.params.code, form.value);
  error.value = null;
  form.value.content = null;
  form.value.attachment = null; // Reset file input

  // Reset file input visual
  const fileInput = document.querySelector('input[type="file"]');
  if (fileInput) {
    fileInput.value = "";
  }

  await fetchTicketDetail();
};

const handleFileChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    form.value.attachment = file; // Menyimpan file ke dalam state form
  }
};

const getAttachmentUrl = (path) => {
  if (!path) return '#';
  if (path.startsWith('http')) return path;
  const baseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:8080/api').replace(/\/api$/, '');
  return `${baseUrl}/${path}`;
};

onMounted(async () => {
  await fetchTicketDetail();

  feather.replace();
});
</script>

<template>
  <!-- Back Button -->
  <div class="mb-6">
    <RouterLink
      :to="{ name: 'app.dashboard' }"
      class="inline-flex items-center text-sm text-gray-600 hover:text-gray-800"
    >
      <i data-feather="arrow-left" class="w-4 h-4 mr-2"></i>
      Kembali ke Daftar Tiket
    </RouterLink>
  </div>

  <!-- Ticket Info -->
  <div class="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
    <div class="p-6">
      <div class="flex items-start justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-800">{{ ticket.title }}</h1>
          <div class="mt-2 flex items-center space-x-4">
            <span
              class="px-3 py-1 text-sm rounded-lg"
              :class="{
                'text-blue-700 bg-blue-100': ticket.status === 'open',
                'text-yellow-700 bg-yellow-100': ticket.status === 'onprogress',
                'text-green-700 bg-green-100': ticket.status === 'resolved',
                'text-red-700 bg-red-100': ticket.status === 'rejected',
              }"
            >
              {{ capitalize(ticket.status) }}
            </span>

            <span
              class="px-3 py-1 text-sm rounded-lg"
              :class="{
                'text-red-700 bg-red-100': ticket.priority === 'high',
                'text-yellow-700 bg-yellow-100': ticket.priority === 'medium',
                'text-green-700 bg-green-100': ticket.priority === 'low',
              }"
            >
              {{ capitalize(ticket.priority) }}
            </span>
            <span class="text-sm text-gray-500">#{{ ticket.code }}</span>
            <span class="text-sm text-gray-500">
              Dibuat pada
              {{
                DateTime.fromISO(ticket.created_at).toFormat(
                  "dd MMMM yyyy, HH:mm",
                )
              }}
            </span>
          </div>
        </div>
        <!-- <button
          class="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
        >
          <i data-feather="download" class="w-4 h-4 inline-block mr-2"></i>
          Lampiran
        </button> -->
      </div>
    </div>
  </div>

  <!-- Discussion Thread -->
  <div class="bg-white rounded-xl shadow-sm border border-gray-100">
    <!-- Thread Header -->
    <div
      class="p-6 border-b border-gray-100"
      v-for="reply in ticket.ticket_replies"
      :key="reply.id"
    >
      <div class="flex items-start space-x-4">
        <img
          :src="`https://ui-avatars.com/api/?name=${reply.user.name}&background=0D8ABC&color=fff`"
          alt="User"
          class="w-10 h-10 rounded-full"
        />
        <div class="flex-1">
          <div class="flex items-center justify-between">
            <div>
              <h4 class="text-sm font-medium text-gray-800">
                {{ reply.user.name }}
              </h4>
              <p class="text-xs text-gray-500">
                {{
                  DateTime.fromISO(reply.created_at).toFormat(
                    "dd MMMM yyyy, HH:mm",
                  )
                }}
              </p>
            </div>
          </div>
          <div class="mt-3 text-sm text-gray-800">
            <p>{{ reply.content }}</p>
            <!-- Link Unduh hanya muncul jika reply.attachment ada (tidak null) -->
            <a
              v-if="reply.attachment"
              :href="getAttachmentUrl(reply.attachment)"
              target="_blank"
              class="inline-flex items-center mt-3 px-3 py-1 bg-gray-50 text-xs rounded-md text-gray-600 hover:bg-gray-200 border border-gray-200"
            >
              <i data-feather="download" class="w-3 h-3 mr-1"></i> Unduh
              Lampiran
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Reply Form -->
    <div class="p-6 border-t border-gray-100">
      <!-- Reply Form (Hanya muncul jika isclose == false) -->
      <div v-if="!ticket.isclose" class="p-6 border-t border-gray-100">
        <h4 class="text-sm font-medium text-gray-800 mb-4">Tambah Balasan</h4>
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div class="group">
            <textarea
              v-model="form.content"
              class="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              :class="{ 'border-red-500 ring-red-500': error?.content }"
              rows="4"
              placeholder="Tulis balasan Anda di sini..."
              minlength="10"
            ></textarea>
            <p class="mt-1 text-xs text-red-500" v-if="error?.content">
              {{ error?.content?.join(", ") }}
            </p>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-4">
              <label
                class="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 cursor-pointer"
              >
                <i
                  data-feather="paperclip"
                  class="w-4 h-4 inline-block mr-2"
                ></i>
                Lampiran
                <!-- Input asli disembunyikan (class="hidden"), tapi otomatis terbuka kalau label diklik -->
                <input
                  type="file"
                  @change="handleFileChange"
                  accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                  class="hidden"
                />
              </label>
              <!-- Tampilkan nama file di samping tombol agar user tahu file sudah terpilih -->
              <span
                v-if="form.attachment"
                class="text-xs text-blue-600 font-medium"
              >
                {{ form.attachment.name }}
              </span>
            </div>
            <button
              class="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
            >
              <i data-feather="send" class="w-4 h-4 inline-block mr-2"></i>
              <span v-if="!loading">Kirim Balasan</span>
              <span v-else>Loading...</span>
            </button>
          </div>
        </form>
      </div>
      <div
        v-else
        class="p-6 border-t border-gray-100 bg-gray-50 text-center rounded-b-xl"
      >
        <p class="text-gray-500 font-medium">
          <i data-feather="lock" class="w-4 h-4 inline-block mr-2"></i>
          Tiket ini telah diselesaikan dan ditutup. Anda tidak dapat mengirim
          balasan lagi.
        </p>
      </div>
    </div>
  </div>
</template>
