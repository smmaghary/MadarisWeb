import fs from "node:fs";
import path from "node:path";

import { CERTIFICATES_DIRECTORY } from "../src/lib/certs";
import {
  BACKEND_URL,
  BASE_4D_URL,
  IMAGES_DIRECTORY,
  PHOTOS_DIRECTORY,
  REPORTS_DIRECTORY,
} from "../src/lib/config";

// Vérifications de « bonne installation » adaptées à l'application Madaris :
// les données viennent du serveur 4D, la base MySQL du template n'est pas requise.

describe("Installation", () => {
  test("You have retained /server/.env.sample", () => {
    expect(fs.existsSync(`${__dirname}/../.env.sample`)).toBe(true);
  });

  test("le modèle d'environnement documente les variables Madaris", () => {
    const sample = fs.readFileSync(`${__dirname}/../.env.sample`, "utf-8");

    expect(sample).toContain("MADARIS_BACKEND_URL");
    expect(sample).toContain("MADARIS_BASE_4D_URL");
    expect(sample).toContain("MADARIS_IMAGES_DIR");
  });

  test("les URL du serveur 4D sont résolues", () => {
    expect(BACKEND_URL).toMatch(/^https?:\/\//);
    expect(BASE_4D_URL.startsWith(BACKEND_URL)).toBe(true);
  });

  test("les dossiers de travail sont des chemins absolus", () => {
    for (const directory of [
      IMAGES_DIRECTORY,
      REPORTS_DIRECTORY,
      PHOTOS_DIRECTORY,
      CERTIFICATES_DIRECTORY,
    ]) {
      expect(path.isAbsolute(directory)).toBe(true);
    }
  });
});
