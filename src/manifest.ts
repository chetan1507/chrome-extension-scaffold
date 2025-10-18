import { defineManifest } from "@crxjs/vite-plugin";

export default defineManifest({
  manifest_version: 3,
  name: "Vite CRXJS React Tailwind Shadecn Starter Template",
  version: "0.0.1",
  action: { default_popup: "src/pages/popup/index.html" },
  background: { service_worker: "src/background/index.ts", type: "module" },
  // icons: {
  //   "16": "icons/icon16.png",
  //   "32": "icons/icon32.png",
  //   "48": "icons/icon48.png",
  //   "128": "icons/icon128.png"
  // },
  permissions: ["storage"],
  host_permissions: ["https://*/*", "http://*/*"],
  content_scripts: [
    {
      matches: ["https://*/*", "http://*/*"],
      js: ["src/content/index.tsx"],
      run_at: "document_idle"
    }
  ]
});
