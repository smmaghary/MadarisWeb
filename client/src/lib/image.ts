import { IMAGES_BASE_URL } from "./api";

// Résolution des URL d'images produits.
// Le v4.2 concaténait `/ImagesRIMSoft/` + le nom de fichier renvoyé par le 4D ;
// un produit sans image n'affiche rien (pas d'attribut src).
export const productImageUrl = (fileName: string): string => {
  if (!fileName) {
    return "";
  }

  return `${IMAGES_BASE_URL}${fileName}`;
};
