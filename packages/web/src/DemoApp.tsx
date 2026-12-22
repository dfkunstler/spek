import { useMemo } from "react";
import { createHashRouter, RouterProvider } from "react-router-dom";
import { RepoProvider } from "./contexts/RepoContext";
import { SiteOptionsContext } from "./contexts/SiteOptionsContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ApiAdapterProvider } from "./api/ApiAdapterContext";
import { AggregationScopeProvider } from "./contexts/AggregationScopeContext";
import { StaticAdapter } from "./api/StaticAdapter";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { SpecList } from "./pages/SpecList";
import { SpecDetail } from "./pages/SpecDetail";
import { ChangeList } from "./pages/ChangeList";
import { ChangeDetail } from "./pages/ChangeDetail";
import { GraphView } from "./pages/GraphView";
import { SchemaList } from "./pages/SchemaList";
import { SchemaDetail } from "./pages/SchemaDetail";
import { TimelinePage } from "./pages/TimelinePage";

const router = createHashRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Dashboard /> },
      { path: "/dashboard", element: <Dashboard /> },
      { path: "/specs", element: <SpecList /> },
      { path: "/specs/*", element: <SpecDetail /> },
      { path: "/changes", element: <ChangeList /> },
      { path: "/changes/:slug", element: <ChangeDetail /> },
      { path: "/graph", element: <GraphView /> },
      { path: "/schemas", element: <SchemaList /> },
      { path: "/schemas/:name", element: <SchemaDetail /> },
      { path: "/timeline", element: <TimelinePage /> },
    ],
  },
]);

function DemoAppInner() {
  const adapter = useMemo(() => new StaticAdapter(), []);

  return (
    <ApiAdapterProvider adapter={adapter}>
      <SiteOptionsContext.Provider value={adapter.siteOptions()}>
        <AggregationScopeProvider>
          <RouterProvider router={router} />
        </AggregationScopeProvider>
      </SiteOptionsContext.Provider>
    </ApiAdapterProvider>
  );
}

export function DemoApp() {
  return (
    <ThemeProvider>
      {/* Layout needs a repository path to render, and sends the reader to `/` without one. The fixed path
          is the provider's initial state, so a link to a view opens that view on a first visit. */}
      <RepoProvider initialPath="demo">
        <DemoAppInner />
      </RepoProvider>
    </ThemeProvider>
  );
}
