// Types métier partagés côté serveur (repris à l'identique côté client).

// Un produit du catalogue (`/consu0` de l'API 4D, 14 colonnes tabulées)
export type Product = {
  code: string;
  designation: string;
  casier: string;
  Stk0: string;
  Stk1: string;
  url: string;
  qteAppro: string;
  rupt: string;
  retvte: string;
  qteFact: string;
  rayon: string;
  famille: string;
  sousFamille: string;
  format: string;
};

// Un article de la vue Appro (`/Appro` de l'API 4D, 7 colonnes tabulées)
export type ApproArticle = {
  code: string;
  designation: string;
  Casier: string;
  Stk0: string;
  Stk1: string;
  Appro: string;
  url: string;
};

// Réponse de `GET /consu0[/:filter]`
export type ProductsResponse = {
  title: string[];
  products: Product[];
};

// Réponse de `GET /Appro[/:search]`
export type ApproResponse = {
  title: string[];
  articles: ApproArticle[];
};
