import path from "node:path";

// Port de `src/config.mjs` du v4.2 : mêmes valeurs par défaut, surchargeables par variables
// d'environnement. Les valeurs du v4.2 sont conservées pour ne pas changer de cible 4D.

// API 4D historique (racine du serveur 4D)
export const BACKEND_URL =
  process.env.MADARIS_BACKEND_URL ?? "http://192.168.1.15:8090";

// Base de l'API CGI 4D (toutes les routes métier passent par là)
export const BASE_4D_URL =
  process.env.MADARIS_BASE_4D_URL ?? `${BACKEND_URL}/4DCGI`;

// Racine du monorepo (le serveur est exécuté depuis le dossier `server/`)
export const PROJECT_DIRECTORY = path.resolve(process.cwd(), "..");

// Dossier des images produits servies sous /ImagesRIMSoft (hors dépôt, comme en v4.2)
export const IMAGES_DIRECTORY = path.resolve(
  process.env.MADARIS_IMAGES_DIR ??
    path.join(PROJECT_DIRECTORY, "..", "ImagesRIMSoft"),
);

// Dossier d'écriture des rapports (« Enregistrer ») — v4.2 : <projet>/../Rapports
export const REPORTS_DIRECTORY = path.resolve(
  process.env.MADARIS_REPORTS_DIR ??
    path.join(PROJECT_DIRECTORY, "..", "Rapports"),
);

// Dossier de réception des photos produits — v4.2 : <projet>/../photoProduits
export const PHOTOS_DIRECTORY = path.resolve(
  process.env.MADARIS_PHOTOS_DIR ??
    path.join(PROJECT_DIRECTORY, "..", "photoProduits"),
);
