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
      plugins: () => [
        {
          // The voice worker loads this runtime from jsDelivr: the bundled copy is never requested, and at
          // 26 MiB it is over the 25 MiB that Cloudflare accepts for one file.
          name: "drop-unused-onnx-runtime",
          generateBundle(_options, bundle) {
            for (const file of Object.keys(bundle))
              if (/ort-wasm[^/]*\.wasm$/.test(file)) delete bundle[file];
          },
        },
      ],
    },
    optimizeDeps: {
      exclude: ["@huggingface/transformers"],
    },
  },
});
