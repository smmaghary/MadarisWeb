import fs from "node:fs";
import path from "node:path";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Le client Madaris et l'API Express tournent sur deux ports en développement.
// Les chemins de l'API sont relayés vers le serveur (APP_PORT, 3310 par défaut)
// pour rester en même origine : aucun CORS à ouvrir, comme en production.

// HTTPS : si des certificats auto-signés existent (`npm run certs` côté serveur),
// Vite les utilise aussi pour que la caméra de MADARIS-PHOTOS fonctionne depuis
// une autre machine du réseau (contexte sécurisé obligatoire).
const certificatesDirectory = path.resolve(process.cwd(), "..", "certs");
const certificateFiles = {
  key: path.join(certificatesDirectory, "selfsigned.key"),
  cert: path.join(certificatesDirectory, "selfsigned.crt"),
};
const hasCertificates =
  fs.existsSync(certificateFiles.key) && fs.existsSync(certificateFiles.cert);

const protocol = hasCertificates ? "https" : "http";
const API_TARGET =
  process.env.VITE_API_PROXY_TARGET ?? `${protocol}://localhost:3310`;

const proxyOptions = {
  target: API_TARGET,
  changeOrigin: true,
  // Certificat auto-signé côté serveur : on ne vérifie pas la chaîne
  secure: false,
};

const apiProxy = {
  "/consu0": proxyOptions,
  "/Appro": proxyOptions,
  "/upload-photo": proxyOptions,
  "/rapport": proxyOptions,
  "/synthese": proxyOptions,
  "/depots": proxyOptions,
  "/ListeLibre": proxyOptions,
  "/ImagesRIMSoft": proxyOptions,
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    https: hasCertificates ? certificateFiles : undefined,
    proxy: apiProxy,
  },
});
