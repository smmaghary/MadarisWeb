import fs from "node:fs";
import path from "node:path";

import { PHOTOS_DIRECTORY } from "../../lib/config";

// Accès disque pour les photos produits envoyées par la page MADARIS-PHOTOS.
// Port de la configuration `multer` de `src/index.mjs` (v4.2) : les fichiers sont
// écrits à plat, sous leur nom d'origine.

class PhotoRepository {
  // Dossier de destination, créé si nécessaire (comme au démarrage du v4.2)
  getDirectory(): string {
    if (!fs.existsSync(PHOTOS_DIRECTORY)) {
      fs.mkdirSync(PHOTOS_DIRECTORY, { recursive: true });
    }

    return PHOTOS_DIRECTORY;
  }

  // Nom de fichier retenu : le nom d'origine transmis par le client
  getFileName(originalName: string): string {
    return path.basename(originalName);
  }
}

export default new PhotoRepository();
