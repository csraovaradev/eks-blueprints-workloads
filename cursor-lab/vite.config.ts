import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  server: {
    // Listen on IPv6 (::) so localhost → ::1 works. host: true + CLI
    // `--host 0.0.0.0` binds IPv4 only; Chrome then gets ERR_CONNECTION_REFUSED.
    host: "::",
    port: 5173,
    strictPort: true,
  },
  test: {
    environment: "node",
  },
});
