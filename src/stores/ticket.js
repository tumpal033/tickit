import { defineStore } from "pinia";
import { axiosInstance } from "@/plugins/axios";
import { handleError } from "@/helpers/errorHelper";
import router from "@/router";

export const useTicketStore = defineStore("ticket", {
  state: () => ({
    tickets: [],
    loading: false,
    error: null,
    success: null,
  }),

  actions: {
    async fetchTickets(params) {
      this.loading = true;

      try {
        const response = await axiosInstance.get(`/ticket`, { params });

        this.tickets = response.data.data;
      } catch (error) {
        this.error = handleError(error);
      } finally {
        this.loading = false;
      }
    },

    async fetchTicket(code) {
      this.loading = true;

      try {
        const response = await axiosInstance.get(`/ticket/${code}`);

        return response.data.data;
      } catch (error) {
        this.error = handleError(error);
      } finally {
        this.loading = false;
      }
    },

    async createTicket(payload) {
      this.loading = true;

      try {
        const response = await axiosInstance.post(`/ticket`, payload);

        this.success = response.data.message;

        router.push({ name: "app.dashboard" });
      } catch (error) {
        this.error = handleError(error);
      } finally {
        this.loading = false;
      }
    },

    async createTicketReply(code, payload) {
      this.loading = true;

      try {
        // 1. Bungkus data ke dalam tipe FormData
        const formData = new FormData();
        formData.append("content", payload.content);

        if (payload.status) {
          formData.append("status", payload.status);
        }

        // Jika user memilih file attachment, masukkan juga ke FormData
        if (payload.attachment) {
          formData.append("attachment", payload.attachment);
        }

        // 2. Kirim formData ke Axios
        const response = await axiosInstance.post(
          `/ticket-reply/${code}`,
          formData,
        );

        this.success = response.data.message;
        return response.data.data;
      } catch (error) {
        this.error = handleError(error);
      } finally {
        this.loading = false;
      }
    },

    async closeTicket(code) {
      this.loading = true;
      try {
        const response = await axiosInstance.post(`/ticket/${code}/close`);
        this.success = response.data.message;

        // Kembalikan data terbaru
        return response.data.data;
      } catch (error) {
        this.error = handleError(error);
      } finally {
        this.loading = false;
      }
    },
  },
});
