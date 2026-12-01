import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    // Cross-origin isolation lets the model use wasm threads; credentialless still loads the model from
    // Hugging Face
    headers: { "Cross-Origin-Opener-Policy": "same-origin", "Cross-Origin-Embedder-Policy": "credentialless" },
    // Only the repository is served through /@fs/: the package is linked from ../.., so its dist/ and node_modules/
    // live there. The rest of the disk stays out of reach. ?video= can still play a file inside the repository.
    fs: { allow: [fileURLToPath(new URL("../..", import.meta.url))] }
  },
  // Pre-bundling would move the package's files, and its worker is found relative to them
  optimizeDeps: { exclude: ["@chesscam/recorder"] }
});
