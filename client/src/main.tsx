import { createRoot, hydrateRoot } from "react-dom/client";
import App, { markAppStarted, preloadPage } from "./App";
import "./index.css";

const container = document.getElementById("root")!;

// El prerender marca qué ruta generó el HTML estático. Si coincide con la URL actual,
// se hidrata (React reutiliza el HTML existente). Si no (p. ej. el panel admin, que
// Netlify sirve con el index.html de la home), se descarta y se renderiza desde cero.
const normalize = (p: string) => p.replace(/\/+$/, "") || "/";
const prerenderedPath = container.dataset.prerenderedPath;

if (prerenderedPath && normalize(prerenderedPath) === normalize(window.location.pathname)) {
  // Primero se descarga el JS de la página. Si falla (Googlebot a veces no lo baja, o hay mala
  // conexión), no se hidrata: el HTML estático queda visible y sus enlaces siguen funcionando.
  preloadPage(window.location.pathname)
    .then(() => {
      hydrateRoot(container, <App />);
      markAppStarted();
    })
    .catch((error) => {
      // Las secciones con animación de entrada vienen ocultas en el HTML: se muestran sin animar.
      document.documentElement.classList.add("static-page");
      console.error("No se pudo cargar el código de la página; se muestra la versión estática.", error);
    });
} else {
  container.innerHTML = "";
  createRoot(container).render(<App />);
}
