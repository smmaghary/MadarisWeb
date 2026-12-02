import multer from "multer";

import photoRepository from "../modules/photo/photoRepository";

// Téléversement des photos produits (multer), comme dans `src/index.mjs` du v4.2 :
// destination = dossier photoProduits, nom de fichier = nom d'origine.
const storage = multer.diskStorage({
  destination: (_req, _file, callback) => {
    try {
      callback(null, photoRepository.getDirectory());
    } catch (error) {
      callback(error as Error, "");
    }
  },
  filename: (_req, file, callback) => {
    callback(null, photoRepository.getFileName(file.originalname));
  },
});

const uploadPhoto = multer({ storage }).single("photo");

export default uploadPhoto;
