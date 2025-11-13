import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
export default defineConfig({
    plugins: [tailwindcss()],
    optimizeDeps: {
        exclude: ["@babylonjs/core", "@babylonjs/loaders", "@babylonjs/materials", "@babylonjs/gui", "@babylonjs/physics"],
    },

});