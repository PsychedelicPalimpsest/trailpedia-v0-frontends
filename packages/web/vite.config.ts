import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@trailpedia/shared": path.resolve(__dirname, "../shared/src"),
      "@trailpedia/mobile/": path.resolve(__dirname, "../mobile/app"),
      "react-native": "react-native-web",
      react: path.resolve(__dirname, "../../node_modules/react"),
      "react-dom": path.resolve(__dirname, "../../node_modules/react-dom"),
    },
  },
  optimizeDeps: {
    include: ["react-native-web"],
  },
  plugins: [react()],
});
