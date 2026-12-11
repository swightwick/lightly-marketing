import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import HelpPage from "./HelpPage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelpPage />
  </StrictMode>,
);
