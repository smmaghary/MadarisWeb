import fs from "node:fs";
import path from "node:path";

import { PROJECT_DIRECTORY } from "./config";

// Certificats HTTPS auto-signés.
// Le v4.2 servait l'application en HTTPS (`https.createServer`) pour que la
// caméra de MADARIS-PHOTOS fonctionne depuis une autre machine du réseau :
// `navigator.mediaDevices` n'est disponible qu'en contexte sécurisé
// (HTTPS, ou HTTP sur localhost uniquement).

export const CERTIFICATES_DIRECTORY = path.resolve(
  process.env.MADARIS_CERTS_DIR ?? path.join(PROJECT_DIRECTORY, "certs"),
);

const KEY_FILE_NAME = "selfsigned.key";
const CERTIFICATE_FILE_NAME = "selfsigned.crt";

export type HttpsCredentials = {
  key: Buffer;
  cert: Buffer;
};

export const readHttpsCredentials = (): HttpsCredentials | null => {
  const keyPath = path.join(CERTIFICATES_DIRECTORY, KEY_FILE_NAME);
  const certificatePath = path.join(
    CERTIFICATES_DIRECTORY,
    CERTIFICATE_FILE_NAME,
  );

  if (!fs.existsSync(keyPath) || !fs.existsSync(certificatePath)) {
    return null;
  }

  return {
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certificatePath),
  };
};

export { CERTIFICATE_FILE_NAME, KEY_FILE_NAME };
