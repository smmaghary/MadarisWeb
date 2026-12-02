import { Outlet } from "react-router";

// Gabarit commun : les écrans Madaris occupent toute la largeur
// (l'en-tête de navigation est propre à chaque écran, comme en v4.2).
function RootLayout() {
  return <Outlet />;
}

export default RootLayout;
