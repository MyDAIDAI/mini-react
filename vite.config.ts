import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import replace from '@rollup/plugin-replace';
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    replace({
      __LOG__: true,
      preventAssignment: true,
    })
  ],
  // 配置路径别名
  resolve: {
    alias: {
      "@src": path.resolve(__dirname, "src"),
      "@packages": path.resolve(__dirname, "packages"),
    },
  },
});
