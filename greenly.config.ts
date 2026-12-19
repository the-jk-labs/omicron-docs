import { defineConfig } from "greenly";

export default defineConfig({
  name: "omicron-docs",
  checks: [
    { name: "TypeScript", command: "pnpm tsc --runExternalCode" },
    { name: "Oxfmt", command: "pnpm fmt:check", onFail: "pnpm fmt" },
    { name: "Oxlint", command: "pnpm lint" },
    { name: "Build", command: "pnpm build" },
  ],
});
