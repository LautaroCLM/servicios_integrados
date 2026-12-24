import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import { lazy, Suspense, type ComponentType, type ReactNode } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

/**
 * Cada página se descarga por separado (code splitting). El <Suspense> de cada ruta
 * también se usa en el prerender (scripts/ssr-routes.tsx), así el HTML estático queda
 * visible mientras se descarga el JS de la página y React lo hidrata sin re-dibujarlo.
 */
type PageModule = { default: ComponentType };
type PageComponent = (() => ReactNode) & { preload: () => Promise<PageModule> };

let appStarted = false;

/** main.tsx avisa cuando la app ya tomó el control de la página. */
export function markAppStarted() {
  appStarted = true;
}

function page(loader: () => Promise<PageModule>): PageComponent {
  const LazyPage = lazy(() =>
    loader().catch((error) => {
      // Al navegar dentro del sitio, si el JS de la página no se descarga (sin conexión o
      // versión nueva publicada), se recarga para mostrar el HTML estático de esa URL.
      // No hay bucle: main.tsx no inicia la app si el JS vuelve a fallar.
      if (!appStarted || !import.meta.env.PROD) throw error;
      window.location.reload();
      return new Promise<PageModule>(() => {});
    })
  );
  function Page() {
    return (
      <Suspense fallback={null}>
        <LazyPage />
      </Suspense>
    );
  }
  return Object.assign(Page, { preload: loader });
}

const Home = page(() => import("./pages/Home"));
const IndustrialMaintenance = page(() => import("@/pages/IndustrialMaintenance"));
const MaintenanceEngineering = page(() => import("@/pages/MaintenanceEngineering"));
const IndustrialReliability = page(() => import("@/pages/IndustrialReliability"));
const MachiningTurnery = page(() => import("@/pages/MachiningTurnery"));
const StainlessSteelManufacturing = page(() => import("@/pages/StainlessSteelManufacturing"));
const IndustrialRefrigeration = page(() => import("@/pages/IndustrialRefrigeration"));
const ChocolateMachinesMaintenance = page(() => import("@/pages/ChocolateMachinesMaintenance"));
const IndustrialOvensMaintenance = page(() => import("@/pages/IndustrialOvensMaintenance"));
const BlogIndex = page(() => import("@/pages/BlogIndex"));
const PreventiveMaintenanceArticle = page(() => import("@/pages/articles/PreventiveMaintenanceArticle"));
const PredictiveMaintenanceArticle = page(() => import("@/pages/articles/PredictiveMaintenanceArticle"));
const CorrectiveVsPreventiveArticle = page(() => import("@/pages/articles/CorrectiveVsPreventiveArticle"));
const PlantShutdownsArticle = page(() => import("@/pages/articles/PlantShutdownsArticle"));
const IndustrialOverhaulArticle = page(() => import("@/pages/articles/IndustrialOverhaulArticle"));
const RootCauseAnalysisArticle = page(() => import("@/pages/articles/RootCauseAnalysisArticle"));
const AutonomousMaintenanceArticle = page(() => import("@/pages/articles/AutonomousMaintenanceArticle"));
const PrivacyPolicy = page(() => import("@/pages/PrivacyPolicy"));
const NotFound = page(() => import("@/pages/NotFound"));

const ROUTES: Array<[path: string, component: PageComponent]> = [
  ["/", Home],
  ["/mantenimiento-industrial", IndustrialMaintenance],
  ["/mantenimiento-industrial/", IndustrialMaintenance],
  ["/ingenieria-de-mantenimiento", MaintenanceEngineering],
  ["/ingenieria-de-mantenimiento/", MaintenanceEngineering],
  ["/confiabilidad-industrial", IndustrialReliability],
  ["/confiabilidad-industrial/", IndustrialReliability],
  ["/torneria-mecanizado", MachiningTurnery],
  ["/torneria-mecanizado/", MachiningTurnery],
  ["/fabricacion-acero-inoxidable", StainlessSteelManufacturing],
  ["/fabricacion-acero-inoxidable/", StainlessSteelManufacturing],
  ["/refrigeracion-industrial", IndustrialRefrigeration],
  ["/refrigeracion-industrial/", IndustrialRefrigeration],
  ["/mantenimiento-maquinas-chocolate", ChocolateMachinesMaintenance],
  ["/mantenimiento-maquinas-chocolate/", ChocolateMachinesMaintenance],
  ["/mantenimiento-hornos-industriales", IndustrialOvensMaintenance],
  ["/mantenimiento-hornos-industriales/", IndustrialOvensMaintenance],
  ["/blog", BlogIndex],
  ["/blog/", BlogIndex],
  ["/blog/mantenimiento-preventivo-industrial", PreventiveMaintenanceArticle],
  ["/blog/mantenimiento-preventivo-industrial/", PreventiveMaintenanceArticle],
  ["/blog/mantenimiento-predictivo-industrial", PredictiveMaintenanceArticle],
  ["/blog/mantenimiento-predictivo-industrial/", PredictiveMaintenanceArticle],
  ["/blog/mantenimiento-correctivo-vs-preventivo", CorrectiveVsPreventiveArticle],
  ["/blog/mantenimiento-correctivo-vs-preventivo/", CorrectiveVsPreventiveArticle],
  ["/blog/paradas-de-planta-industriales", PlantShutdownsArticle],
  ["/blog/paradas-de-planta-industriales/", PlantShutdownsArticle],
  ["/blog/overhaul-industrial", IndustrialOverhaulArticle],
  ["/blog/overhaul-industrial/", IndustrialOverhaulArticle],
  ["/blog/analisis-causa-raiz-mantenimiento", RootCauseAnalysisArticle],
  ["/blog/analisis-causa-raiz-mantenimiento/", RootCauseAnalysisArticle],
  ["/blog/confiabilidad-industrial-mantenimiento-autonomo", AutonomousMaintenanceArticle],
  ["/blog/confiabilidad-industrial-mantenimiento-autonomo/", AutonomousMaintenanceArticle],
  ["/privacidad", PrivacyPolicy],
  ["/privacidad/", PrivacyPolicy],
  ["/politica-de-privacidad", PrivacyPolicy],
  ["/politica-de-privacidad/", PrivacyPolicy],
  ["/404", NotFound],
  ["/404/", NotFound],
];

/** Descarga el JS de la página de una ruta antes de iniciar la app. */
export function preloadPage(pathname: string) {
  const match = ROUTES.find(([path]) => path === pathname);
  return (match ? match[1] : NotFound).preload();
}

function Router() {
  return (
    <Switch>
      {ROUTES.map(([path, component]) => (
        <Route key={path} path={path} component={component} />
      ))}
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

/**
 * Proveedores globales. Se comparte con el prerender para que el HTML estático
 * y el árbol del cliente coincidan al hidratar.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          {children}
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <AppShell>
      <Router />
    </AppShell>
  );
}

export default App;
