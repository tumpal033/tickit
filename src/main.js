import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { registerSW } from 'virtual:pwa-register'

if ('serviceWorker' in navigator) {
  registerSW({
    onNeedRefresh() {
      console.log('Konten baru tersedia, silakan refresh.');
    },
    onOfflineReady() {
      console.log('Aplikasi siap digunakan secara offline!');
    },
  });
}

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
