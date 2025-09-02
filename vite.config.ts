import { defineConfig } from "vite";
import react from "@vitejs/plugin-react"; // or vue()
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 👈 add here
  ],
});