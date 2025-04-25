import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  modules: ["@pinia/nuxt", "nuxt-vuefire"],

  vuefire: {
    config: {
      apiKey:
        "BLOK4ni2GryOHWjn5uorkwffgjCpvFLg__EHbt9Au3b-H4JonM-MEjQycSmQVLEutewkwWuH5gj17J-0CiXMtJo",
      authDomain: "kawai-travel.firebaseapp.com",
      projectId: "kawai-travel",
      storageBucket: "kawai-travel.appspot.com",
      messagingSenderId: "699843888234",
      appId: "1:699843888234:web:a48d347ae5b683a569b613",
    },
    // Авторизация и другие сервисы
    // auth: true,
    firestore: true,
    storage: true,
  },
});
