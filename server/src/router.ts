import express from "express";

// Routage sensible à la casse : la page React `/appro` et l'API `/Appro`
// (URL du v4.2) doivent pouvoir coexister quand Express sert le client compilé.
const router = express.Router({ caseSensitive: true });

/* ************************************************************************* */
// Déclaration des routes de l'application Madaris
// Les URL publiques sont celles du v4.2 : rien ne change pour les clients.
/* ************************************************************************* */

import approActions from "./modules/appro/approActions";
import catalogActions from "./modules/catalog/catalogActions";
import legacyActions from "./modules/legacy/legacyActions";
import photoActions from "./modules/photo/photoActions";
import reportActions from "./modules/report/reportActions";

import uploadPhoto from "./middlewares/uploadPhoto";

// Listes en cascade (rayons / familles / sous-familles)
router.get("/consu0/api/listeRayons", catalogActions.browseRayons);
router.get("/consu0/api/listeFamilles", catalogActions.browseFamilles);
router.get("/consu0/api/listeSousFamilles", catalogActions.browseSousFamilles);

// Catalogue de produits (tableau et vue carousel)
router.get("/consu0", catalogActions.browse);
router.get("/consu0/:filter", catalogActions.browse);

// Approvisionnement du stock 1
router.get("/Appro", approActions.browse);
router.get("/Appro/:search", approActions.browse);
router.post("/Appro/save-report", reportActions.add);

// Photos produits (MADARIS-PHOTOS)
router.post("/upload-photo", uploadPhoto, photoActions.add);

// Relais 4D historiques
router.get("/rapport/:data", legacyActions.readReport);
router.get("/synthese/:data", legacyActions.readSynthese);
router.get("/depots", legacyActions.readDepots);
router.get("/ListeLibre/:data", legacyActions.readListeLibre);

/* ************************************************************************* */

export default router;
