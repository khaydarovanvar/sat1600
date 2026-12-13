import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import "./lib/i18n";
import { applyPrefs } from "./lib/store";
import { applyTheme } from "./lib/theme";
import App from "./App";
import { registerSW } from "./lib/offline";
import { watchStaleChunks } from "./lib/stale";
import { startCloud } from "./lib/cloud";

applyPrefs();
applyTheme();
registerSW();
watchStaleChunks();
startCloud();
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
