// Import des modules React et React Router
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { QueryClientProvider } from "@tanstack/react-query";
import { Navigate, RouterProvider, createBrowserRouter } from "react-router";

// État global (Contexts) et cache de requêtes
import { SelectionProvider } from "./contexts/SelectionContext";
import { SettingsProvider } from "./contexts/SettingsContext";
import { SynthesisProvider } from "./contexts/SynthesisContext";
import queryClient from "./lib/queryClient";

// Styles de base
import "./styles/global.css";

/* ************************************************************************* */

// Gabarit + écrans de l'application Madaris
import RootLayout from "./components/layout/RootLayout";
import ApproPage from "./pages/ApproPage/ApproPage";
import PhotoCapturePage from "./pages/PhotoCapturePage/PhotoCapturePage";
import ProductsCarouselPage from "./pages/ProductsCarouselPage/ProductsCarouselPage";
import ProductsListPage from "./pages/ProductsListPage/ProductsListPage";
import SetupPage from "./pages/SetupPage/SetupPage";

/* ************************************************************************* */

// Routing centralisé (méthodologie du monorepo).
// Les URL des vues du v4.2 sont conservées en tant qu'alias.
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <SetupPage /> },
      { path: "menu", element: <SetupPage /> },
      { path: "liste", element: <ProductsListPage /> },
      { path: "carousel", element: <ProductsCarouselPage /> },
      // (`/consu0` reste l'URL de l'API : la vue tableau est servie sur `/liste`,
      //  comme la route `/liste` du v4.2)
      { path: "appro", element: <ApproPage /> },
      { path: "photos", element: <PhotoCapturePage /> },
      { path: "photoProduit.html", element: <PhotoCapturePage /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);

/* ************************************************************************* */

const rootElement = document.getElementById("root");

if (rootElement == null) {
  throw new Error(`Your HTML Document should contain a <div id="root"></div>`);
}

createRoot(rootElement).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <SettingsProvider>
        <SynthesisProvider>
          <SelectionProvider>
            <RouterProvider router={router} />
          </SelectionProvider>
        </SynthesisProvider>
      </SettingsProvider>
    </QueryClientProvider>
  </StrictMode>,
);
