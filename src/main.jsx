import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App.jsx";
import { installAnalytics } from "./services/analytics.js";
import "./styles/global.css";

installAnalytics();

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
