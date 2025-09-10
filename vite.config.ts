import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import svgr from "vite-plugin-svgr";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    svgr({ exportAsDefault: true, include: "**/*.svg" }),
    react(),
    tailwindcss(),
    tsconfigPaths()],
});
