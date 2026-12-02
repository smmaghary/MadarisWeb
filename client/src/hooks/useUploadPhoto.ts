import { useCallback } from "react";

import { UPLOAD_PHOTO_URL, apiUrl } from "../lib/api";

export type UploadPhotoResult = {
  ok: boolean;
  errorText: string;
};

// Envoi d'une photo produit au serveur (multer en face).
// Port du `fetch('/upload-photo')` de la page MADARIS-PHOTOS (v4.2) :
// le texte d'erreur renvoyé par le serveur est remonté tel quel.
export const useUploadPhoto = () =>
  useCallback(
    async (blob: Blob, fileName: string): Promise<UploadPhotoResult> => {
      const formData = new FormData();

      formData.append("photo", blob, `${fileName}.jpg`);

      const response = await fetch(apiUrl(UPLOAD_PHOTO_URL), {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        return { ok: true, errorText: "" };
      }

      return { ok: false, errorText: await response.text() };
    },
    [],
  );
