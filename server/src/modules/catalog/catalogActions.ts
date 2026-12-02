import type { RequestHandler } from "express";

import catalogRepository from "./catalogRepository";

// Lecture d'un paramètre de requête sous forme de chaîne
const asString = (value: unknown): string | undefined =>
  typeof value === "string" && value !== "" ? value : undefined;

// Toutes les listes de produits (remplace les 3 modes HTML/JSON du v4.2)
const browse: RequestHandler = async (req, res, next) => {
  try {
    const products = await catalogRepository.readProducts({
      searchType: asString(req.query.searchType),
      searchValue: asString(req.query.searchValue),
      filter: req.params.filter,
      page: asString(req.query.page),
    });

    res.json(products);
  } catch (err) {
    next(err);
  }
};

// Rayons disponibles
const browseRayons: RequestHandler = async (_req, res, next) => {
  try {
    res.json(await catalogRepository.readRayons());
  } catch (err) {
    next(err);
  }
};

// Familles d'un rayon
const browseFamilles: RequestHandler = async (req, res, next) => {
  const rayon = asString(req.query.rayon);

  if (!rayon) {
    res.status(400).send("Rayon query parameter is required");
    return;
  }

  try {
    res.json(await catalogRepository.readFamilles(rayon));
  } catch (err) {
    next(err);
  }
};

// Sous-familles d'une famille
const browseSousFamilles: RequestHandler = async (req, res, next) => {
  const rayon = asString(req.query.rayon);
  const famille = asString(req.query.famille);

  if (!rayon || !famille) {
    res.status(400).send("Rayon and Famille query parameters are required");
    return;
  }

  try {
    res.json(await catalogRepository.readSousFamilles(rayon, famille));
  } catch (err) {
    next(err);
  }
};

export default { browse, browseRayons, browseFamilles, browseSousFamilles };
