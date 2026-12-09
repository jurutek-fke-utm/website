import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so the built site works on GitHub Pages and in a preview folder.
export default defineConfig({
  plugins: [react()],
  base: "./",
  server: {
    // The local project folder contains a "#" (C:\Users\#Sam\...). Vite treats that as a URL
    // fragment when resolving /src/main.tsx and refuses to serve it, so the allow-list check is
    // relaxed for the dev server only. Production output is unaffected.
    fs: { strict: false },
  },
});
