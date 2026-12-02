import type { ApproArticle, Product } from "../types";

// Port de `src/utils/parseTabText.mjs`, `parseTabTextConsu0.mjs`,
// `generateTableRows.mjs` et `generateTableRowsConsu0.mjs`.
//
// Le v4.2 produisait des chaînes HTML (`<tr>...`). Ici on produit des objets typés :
// c'est React qui se charge du rendu. Les règles de découpage sont identiques
// (`\t`, saut de lignes, lignes d'en-tête ignorées).

const splitLines = (textData: string): string[] => {
  if (!textData) {
    return [];
  }

  return textData.trim().split(/\r?\n/);
};

// En-têtes ignorés en tête de réponse : 3 lignes pour `consu0`, 2 pour `Appro`
const CONSU0_HEADER_LINES = 3;
const APPRO_HEADER_LINES = 2;

// Titre affiché au-dessus du tableau.
// v4.2 : `<h4>lignes[0]<br>lignes[1]</h4>` pour consu0, `lignes[1]` pour Appro.
const readTitle = (textData: string, lineIndexes: number[]): string[] => {
  const lines = splitLines(textData);

  return lineIndexes.map((index) => (lines[index] ?? "").trim());
};

export const parseProductTitle = (textData: string): string[] =>
  readTitle(textData, [0, 1]);

export const parseApproTitle = (textData: string): string[] =>
  readTitle(textData, [1]);

// `consu0` : code, designation, casier, Stk0, Stk1, url, qteAppro, rupt,
//            retvte, qteFact, rayon, famille, sousFamille, format
export const parseProducts = (textData: string): Product[] => {
  const lines = splitLines(textData);

  return lines
    .slice(CONSU0_HEADER_LINES)
    .filter((line) => line.trim() !== "")
    .map((line) => {
      const [
        code,
        designation,
        casier,
        Stk0,
        Stk1,
        url,
        qteAppro,
        rupt,
        retvte,
        qteFact,
        rayon,
        famille,
        sousFamille,
        format,
      ] = line.split("\t");

      return {
        code: code ?? "",
        designation: designation ?? "",
        casier: casier ?? "",
        Stk0: Stk0 ?? "",
        Stk1: Stk1 ?? "",
        url: url ?? "",
        qteAppro: qteAppro ?? "",
        rupt: rupt ?? "",
        retvte: retvte ?? "",
        qteFact: qteFact ?? "",
        rayon: rayon ?? "",
        famille: famille ?? "",
        sousFamille: sousFamille ?? "",
        format: format ?? "",
      };
    });
};

// `Appro` : code, designation, Casier, Stk0, Stk1, Appro, url
export const parseApproArticles = (textData: string): ApproArticle[] => {
  const lines = splitLines(textData);

  return lines
    .slice(APPRO_HEADER_LINES)
    .filter((line) => line.trim() !== "")
    .map((line) => {
      const [code, designation, Casier, Stk0, Stk1, Appro, url] =
        line.split("\t");

      return {
        code: code ?? "",
        designation: designation ?? "",
        Casier: Casier ?? "",
        Stk0: Stk0 ?? "",
        Stk1: Stk1 ?? "",
        Appro: Appro ?? "",
        url: url ?? "",
      };
    });
};

// Listes simples (rayons, familles, sous-familles) : valeurs séparées par des
// retours à la ligne ou des tabulations.
export const parseSimpleList = (textData: string): string[] => {
  if (!textData || typeof textData !== "string") {
    return [];
  }

  return textData
    .trim()
    .split(/[\n\t]+/)
    .filter(Boolean);
};
