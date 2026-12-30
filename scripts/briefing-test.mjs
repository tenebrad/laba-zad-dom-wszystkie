import { call } from "./call.mjs";

// npm run briefing:test  -> lokalny serwer; npm run briefing:prod -> adres z APP_URL.
const prod = process.argv.includes("--prod");
await call({
  baseUrl: "http://127.0.0.1:3001",
  baseUrlEnv: prod ? "APP_URL" : undefined,
  path: "/api/cron/morning",
  secretName: "CRON_SECRET",
});
