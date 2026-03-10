import { createRoot } from "react-dom/client";
import { StrictMode } from "react";

// Componentes, idioma, estilos y el root
import App from "./app/routers/routerApp";
import "./i18n.ts";
import "./styles/tailwind.css";
import "./styles/variables.css";
import "./styles/custom.css";
import { root } from "./ui/utils/dataTypes.ts";

if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
