## 2024-06-08 - Critical API Key Exposure
**Vulnerability:** The Gemini API key is hardcoded directly into the client-side JavaScript bundle via `process.env.API_KEY` defined in `vite.config.ts`, making it completely exposed to any user viewing the website's source code.
**Learning:** Using `define` in Vite config with a server-side environment variable effectively hardcodes the secret into the frontend artifact. Even though it looks like an environment variable access (`process.env.API_KEY`), it is replaced at build time with the literal key string.
**Prevention:** Never use `define` in frontend build tools to inject secrets. Instead, configure a Vite proxy server to attach the API key to the request headers securely on the server side, and route client-side calls through this proxy.
