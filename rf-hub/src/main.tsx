import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@rf/brand/tokens.css";
import "@rf/brand/base.css";
import "./app.css";
import { App } from "./App";

const container = document.getElementById("root");
if (!container) {
  throw new Error("No se encontró el nodo #root");
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>
);
