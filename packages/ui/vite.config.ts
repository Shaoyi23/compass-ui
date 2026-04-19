import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

export default defineConfig(() => {
  const lifecycleEvent = process.env.npm_lifecycle_event ?? "";
  const isStorybookRun =
    lifecycleEvent === "storybook" || lifecycleEvent === "build-storybook";

  return {
    plugins: [
      react(),
      ...(!isStorybookRun
        ? [
            dts({
              include: ["src"],
              insertTypesEntry: true
            })
          ]
        : [])
    ],
    resolve: {
      alias: {
        "@": resolve(__dirname, "./src")
      }
    },
    build: {
      lib: {
        entry: resolve(__dirname, "./src/index.ts"),
        name: "CompassUI",
        fileName: (format) => (format === "es" ? "index.js" : "index.cjs"),
        formats: ["es", "cjs"]
      },
      rollupOptions: {
        external: ["react", "react-dom", "@emotion/react", "@emotion/styled"],
        output: {
          globals: {
            react: "React",
            "react-dom": "ReactDOM"
          }
        }
      }
    },
    test: {
      globals: true,
      environment: "jsdom",
      setupFiles: "./vitest.setup.ts",
      css: true,
      coverage: {
        provider: "v8",
        reporter: ["text", "html"],
        exclude: [
          "dist/**",
          "storybook-static/**",
          "stories/**",
          "tests/**",
          "**/*.stories.*",
          "**/*.types.ts",
          "**/index.ts"
        ]
      }
    }
  };
});
