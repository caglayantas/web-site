import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

const root = import.meta.dirname;

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(root, "client", "src") } },
  // The photo resizing service only exists on Vercel (see ResponsiveImage.tsx).
  define: { __IMAGE_OPTIMIZER__: JSON.stringify(Boolean(process.env.VERCEL)) },
  root: path.resolve(root, "client"),
  publicDir: path.resolve(root, "client", "public"),
  // One self-contained file for scripts/prerender.mjs.
  ssr: { noExternal: true },
  build: isSsrBuild
    ? { outDir: path.resolve(root, "dist/server"), emptyOutDir: true, copyPublicDir: false }
    : {
        outDir: path.resolve(root, "dist/public"),
        emptyOutDir: true,
        rollupOptions: {
          output: {
            // React and the router are on every page and rarely change; everything
            // else is split by the page that needs it.
            manualChunks(id: string) {
              return /node_modules\/(?:\.pnpm\/[^/]+\/node_modules\/)?(?:react|react-dom|scheduler|wouter|regexparam|use-sync-external-store)\//.test(id) ? "react" : undefined;
            },
          },
        },
      },
}));
