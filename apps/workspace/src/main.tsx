import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App";
import { ErrorBoundary } from "./components/ErrorBoundary";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary
      title="Ruang kerja mengalami gangguan"
      description="Muat ulang halaman atau coba lagi untuk melanjutkan."
    >
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
