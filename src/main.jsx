// GS2/src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./css/styles.css"; // ajuste se seu styles.css estiver em outra pasta
import "./css/Dashboard.css";
import "./css/player.css";
// FontAwesome
import "@fortawesome/fontawesome-free/css/all.min.css";

import { BrowserRouter } from "react-router-dom";

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error("Elemento #root não encontrado no DOM — verifique index.html");
}
createRoot(rootEl).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
