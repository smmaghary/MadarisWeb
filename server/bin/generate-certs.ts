import fs from "node:fs";
import path from "node:path";

import selfsigned from "selfsigned";

import {
  CERTIFICATES_DIRECTORY,
  CERTIFICATE_FILE_NAME,
  KEY_FILE_NAME,
} from "../src/lib/certs";

// Port de `src/scripts/generate-certs.mjs` (v4.2) : certificat auto-signé
// `localhost`, valable 1 an, utilisé pour servir l'application en HTTPS
// (nécessaire à la caméra de MADARIS-PHOTOS depuis une autre machine).

const attributes = [{ name: "commonName", value: "localhost" }];

const pems = selfsigned.generate(attributes, {
  keySize: 2048,
  days: 365,
  algorithm: "sha256",
  extensions: [{ name: "basicConstraints", cA: true }],
});

fs.mkdirSync(CERTIFICATES_DIRECTORY, { recursive: true });

fs.writeFileSync(
  path.join(CERTIFICATES_DIRECTORY, KEY_FILE_NAME),
  pems.private,
);
fs.writeFileSync(
  path.join(CERTIFICATES_DIRECTORY, CERTIFICATE_FILE_NAME),
  pems.cert,
);

console.info(`Certificates generated in ${CERTIFICATES_DIRECTORY}`);
