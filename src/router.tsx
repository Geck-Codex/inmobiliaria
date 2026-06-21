/* eslint-disable react-refresh/only-export-components -- archivo de rutas: exporta el router además de wrappers de carga diferida */
import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { Index } from './pages/Index';

// Cada propuesta se carga bajo demanda (code-splitting por ruta).
const PortalProposal = lazy(() =>
  import('./propuestas/portal/PortalProposal').then((m) => ({
    default: m.PortalProposal,
  }))
);
const LujoProposal = lazy(() =>
  import('./propuestas/lujo/LujoProposal').then((m) => ({
    default: m.LujoProposal,
  }))
);
const BoutiqueProposal = lazy(() =>
  import('./propuestas/boutique/BoutiqueProposal').then((m) => ({
    default: m.BoutiqueProposal,
  }))
);
const AuroraProposal = lazy(() =>
  import('./propuestas/aurora/AuroraProposal').then((m) => ({
    default: m.AuroraProposal,
  }))
);

function Loader() {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-950 text-slate-300">
      <div className="flex flex-col items-center gap-3">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-slate-600 border-t-white" />
        <span className="text-sm">Cargando propuesta…</span>
      </div>
    </div>
  );
}

const withSuspense = (node: ReactNode) => (
  <Suspense fallback={<Loader />}>{node}</Suspense>
);

const routes: RouteObject[] = [
  { path: '/', element: <Index /> },
  { path: '/propuesta-1', element: withSuspense(<PortalProposal />) },
  { path: '/propuesta-2', element: withSuspense(<LujoProposal />) },
  { path: '/propuesta-3', element: withSuspense(<BoutiqueProposal />) },
  { path: '/propuesta-4', element: withSuspense(<AuroraProposal />) },
];

export const router = createBrowserRouter(routes);
