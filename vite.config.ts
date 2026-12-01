import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// Standard TanStack Start setup. `nitro()` builds a Node server into .output/
// (run it with `npm start`); pass a preset such as nitro({ preset: "vercel" })
// or "netlify" / "cloudflare-module" to target another host.
export default defineConfig({
  server: { port: 3000 },
  plugins: [tsConfigPaths(), tanstackStart(), nitro(), viteReact(), tailwindcss()],
});
