// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL?.trim().replace(/\/$/, "") || "https://sulitap.io",
  // Loads during the opening animation and makes it stutter in development.
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
