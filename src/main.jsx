import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./site.css";
import App from "./App.jsx";
import { startAnalytics } from "./lib/analytics";
import { BASENAME } from "./site";

startAnalytics();

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter basename={BASENAME}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
