// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import tailwindcss from '@tailwindcss/vite'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react(), tailwindcss()],
// })
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    allowedHosts: [
      "craps-expressed-cape-mysimon.trycloudflare.com",
      "val-possibly-casting-someone.trycloudflare.com",
      "undertake-attorneys-relationship-functionality.trycloudflare.com",
      "rack-classified-photographers-ment.trycloudflare.com",
      "discussing-consultants-submitted-incident.trycloudflare.com",  
      "boys-webpage-nails-definitions.trycloudflare.com",
      "nancy-acquisitions-picked-roulette.trycloudflare.com"
      
    ],
  },
  build: {
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes("node_modules/react")) {
            return "react-vendor";
          }
          if (id.includes("node_modules/framer-motion")) {
            return "framer";
          }
        },
      },
    },
  },
});



