
import { createRoot } from "react-dom/client";
import App from "./App";

// Create a container and attach a shadow root
const host = document.createElement("div");
host.id = "my-ext-root";
const shadow = host.attachShadow({ mode: "open" });

// Inject our content CSS (bundled by Vite) into shadow root
const styleHref = chrome.runtime.getURL("content/content.css");
const linkEl = document.createElement("link");
linkEl.setAttribute("rel", "stylesheet");
linkEl.setAttribute("href", styleHref);
shadow.appendChild(linkEl);

// App mount point
const app = document.createElement("div");
shadow.appendChild(app);

// Put host into page (top-most but safe)
document.documentElement.appendChild(host);

// Render React
createRoot(app).render(<App />);
