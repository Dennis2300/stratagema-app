// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  modules: ["@nuxtjs/supabase"],
  supabase: {
    redirectOptions: {
      login: "/",
      callback: "/confirm",
      exclude: [
        "/",
        "/characters",
        "/characters/**",
        "/weapons",
        "/weapons/**",
        "/artifacts",
        "/redeem-codes",
        "/current-banner",
        "/about",
        "/privacy-policy",
      ],
    },
  },
  app: {
    head: {
      htmlAttrs: { "data-theme": "forest" },
      title: "Stratagema",
      titleTemplate: "Stratagema | Simple Genshin Impact Build Guides",
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        {
          rel: "preload",
          href: "/fonts/Inter-Regular.woff2",
          as: "font",
          type: "font/woff2",
          crossorigin: "anonymous",
        },
        {
          rel: "preload",
          href: "/fonts/Genshin.woff2",
          as: "font",
          type: "font/woff2",
          crossorigin: "anonymous",
        },
        {
          rel: "preload",
          href: "/fonts/Poppins-Regular.woff2",
          as: "font",
          type: "font/woff2",
          crossorigin: "anonymous",
        },
      ],
      meta: [
        {
          name: "description",
          content:
            "Stratagema is a Genshin Impact build guide — find the best weapons, artifacts, and team comps for every character.",
        },
        { property: "og:title", content: "Stratagema" },
        {
          property: "og:description",
          content:
            "Genshin Impact build guide — find the best weapons, artifacts, and team comps for every character.",
        },
        {
          property: "og:image",
          content: "https://www.stratagema.app/og-image.webp",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://www.stratagema.app" },
        { property: "og:site_name", content: "Stratagema" },

        // Twitter/X
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Stratagema" },
        {
          name: "twitter:description",
          content:
            "Genshin Impact build guide — find the best weapons, artifacts, and team comps for every character.",
        },
        {
          name: "twitter:image",
          content: "https://www.stratagema.app/og-image.webp",
        },
      ],
    },
  },
});
