import type { RequestHandler } from "express";

import legacyRepository from "./legacyRepository";

// Les statuts et les corps de l'API 4D sont relayés tels quels au client,
// exactement comme dans `src/index.mjs` (v4.2).

const readReport: RequestHandler = async (req, res) => {
  try {
    const response = await legacyRepository.readReport(req.params.data);

    res.status(response.status).send(response.body);
  } catch (error) {
    console.error("[Rapport] Error forwarding request:", error);
    res.status(500).send("Internal Server Error while forwarding report.");
  }
};

const readSynthese: RequestHandler = async (req, res) => {
  try {
    const response = await legacyRepository.readSynthese(req.params.data);

    res.status(response.status).send(response.body);
  } catch (error) {
    console.error("[Synthese] Error forwarding request:", error);
    res.status(500).send("Internal Server Error while forwarding synthesis.");
  }
};

const readDepots: RequestHandler = async (_req, res) => {
  try {
    const response = await legacyRepository.readDepots();

    res.status(response.status).send(response.body);
  } catch (error) {
    console.error("[Depots] Error forwarding request:", error);
    res.status(500).send("Internal Server Error while forwarding depots.");
  }
};

const readListeLibre: RequestHandler = async (req, res) => {
  try {
    const response = await legacyRepository.readListeLibre(req.params.data);

    res.status(response.status).send(response.body);
  } catch (error) {
    console.error("[ListeLibre] Error forwarding request:", error);
    res.status(500).send("Internal Server Error while forwarding list.");
  }
};

export default { readReport, readSynthese, readDepots, readListeLibre };
