import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import "./lib/i18n";
import { applyPrefs } from "./lib/store";
import App from "./App";
import { registerSW } from "./lib/offline";
import { startCloud } from "./lib/cloud";

applyPrefs();
registerSW();
startCloud();
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
