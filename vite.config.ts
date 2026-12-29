// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { nitro } from "nitro/vite";
import { readFile } from "node:fs/promises";
import type { PreviewServer, ViteDevServer } from "vite";

// Serve the local review file without adding a duplicate site to public builds.
function worldPreview(server: ViteDevServer | PreviewServer) {
  server.middlewares.use(async (req, res, next) => {
    if (req.url?.split("?")[0].toLowerCase() !== "/meridian-digital-world.html") return next();
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    try {
      res.end(await readFile(".world.local/Meridian-Digital-World.html"));
    } catch (error) {
      next(error);
    }
  });
}

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    plugins: [
      {
        name: "meridian-world-preview",
        configureServer: worldPreview,
        configurePreviewServer: worldPreview,
      },
      nitro({
        preset: "vercel",
      }),
    ],
  },
});
