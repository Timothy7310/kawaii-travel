import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },

  alias: {
    "@": fileURLToPath(new URL("./src", import.meta.url)),
  },

  dir: {
    pages: "src/app/routes",
    layouts: "src/app/layouts",
    middleware: "src/app/middleware",
    plugins: "src/app/plugins",
  },

  css: [
    "~/src/shared/assets/css/main.css",
    "vue3-openlayers/dist/vue3-openlayers.css",
    "ol/ol.css",
  ],

  components: {
    dirs: [
      { path: "~/src/shared/ui", pathPrefix: false },
      { path: "~/src/widgets", pathPrefix: false },
    ],
  },

  imports: {
    dirs: ["src/entities/trip/model"],
  },

  app: {
    head: {
      title: "Kawaii Travel — Аудиогид по Японии",
      htmlAttrs: { lang: "ru" },
      link: [
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/apple-touch-icon.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "32x32",
          href: "/favicon-32x32.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "16x16",
          href: "/favicon-16x16.png",
        },
        {
          rel: "manifest",
          href: "/site.webmanifest",
        },
        {
          rel: "mask-icon",
          href: "/safari-pinned-tab.svg",
          color: "#5bbad5",
        },
      ],
      meta: [
        {
          name: "msapplication-TileColor",
          content: "#2b5797",
        },
        {
          name: "theme-color",
          media: "(prefers-color-scheme: dark)",
          content: "#030712",
        },
        {
          name: "theme-color",
          media: "(prefers-color-scheme: light)",
          content: "#fdf4ff",
        },
      ],
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  modules: [
    "@pinia/nuxt",
    "nuxt-vuefire",
    "@nuxt/ui",
    "@nuxt/image",
    "yandex-metrika-module-nuxt3",
  ],

  yandexMetrika: {
    id: "103893646",
    defer: true,
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
  },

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
    firestore: true,
    storage: true,
  },

  fonts: {
    families: [
      {
        name: "Cherry Bomb One",
        provider: "google",
        unicodeRange: [
          "U+304B",
          "U+308F",
          "U+3044",
          "U+0054",
          "U+0072",
          "U+0061",
          "U+0076",
          "U+0065",
          "U+006C",
        ],
      },
      {
        name: "Mochiy Pop P One",
        provider: "google",
      },
      { name: "Roboto", provider: "google" },
    ],
  },

  icon: {
    customCollections: [
      {
        prefix: "kawaii-icon",
        dir: "./src/shared/assets/icons",
      },
    ],
    clientBundle: {
      icons: [
        "kawaii-icon:pause-to-play-transition",
        "kawaii-icon:play-to-pause-transition",
      ],
      scan: true,
    },
  },
});
