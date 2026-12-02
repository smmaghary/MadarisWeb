import type { RequestHandler } from "express";

import approRepository from "./approRepository";

// Lecture d'un paramètre de requête sous forme de chaîne
const asString = (value: unknown): string | undefined =>
  typeof value === "string" && value !== "" ? value : undefined;

// Liste des articles à approvisionner
const browse: RequestHandler = async (req, res, next) => {
  try {
    const articles = await approRepository.readArticles({
      search: req.params.search,
      page: asString(req.query.page),
    });

    res.json(articles);
  } catch (err) {
    next(err);
  }
};

export default { browse };
