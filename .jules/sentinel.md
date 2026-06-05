## 2025-06-05 - Vite Config Exposing API Keys

**Vulnerability:** The `vite.config.ts` was using Vite's `define` option to inject `process.env.GEMINI_API_KEY` directly into the client-side bundle. This means the API key would be visible to anyone inspecting the frontend source code.
**Learning:** Using `define` in Vite for sensitive environment variables is highly insecure for frontend applications as it embeds the plain text secret into the built assets.
**Prevention:** Remove sensitive keys from the `define` block. Instead, configure a Vite proxy using `server.proxy.configure` to inject the necessary headers (e.g., `x-goog-api-key`) server-side when forwarding requests to the external API during local development, and handle it similarly via a backend proxy in production.

**Update for Production Safety:** The patch originally relied on Vite's `server.proxy` which does not run in a production build (`pnpm build`). To securely proxy the API in production and truly fix the issue, a Node.js Express backend (`server.js`) was added to serve the built static assets and host an active proxy using `http-proxy-middleware`.
