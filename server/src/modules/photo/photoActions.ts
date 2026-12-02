import type { RequestHandler } from "express";

// Réception d'une photo produit (`POST /upload-photo`, champ `photo`).
// Réponses identiques au v4.2 (texte brut).
const add: RequestHandler = (req, res) => {
  if (!req.file) {
    res.status(400).send("No file uploaded.");
    return;
  }

  console.info("File uploaded:", req.file.originalname);
  res.status(200).send("Photo uploaded successfully!");
};

export default { add };
