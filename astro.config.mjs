import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://mauc.ai",
  output: "server",
  adapter: cloudflare({
    remoteBindings: false,
    imageService: "compile",
  }),
  // The site has no Astro session: without this the adapter would create a KV namespace at the next deploy.
  session: false,
  integrations: [react()],
  devToolbar: {
    enabled: false,
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "fr", "es", "ja"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    worker: {
      format: "es",
    },
    optimizeDeps: {
      exclude: ["@huggingface/transformers"],
    },
  },
});
