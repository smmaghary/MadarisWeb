import {
  parseApproArticles,
  parseApproTitle,
  parseProductTitle,
  parseProducts,
  parseSimpleList,
} from "../../src/lib/parseTabText";

// Réponses 4D factices : mêmes formes tabulées qu'en production
const consu0Text = [
  "MADARIS - LISTE DES PRODUITS",
  "Rayon: TOUS / Page: 1",
  "code\tdesignation\tcasier\tStk0\tStk1\turl\tqteAppro\trupt\tretvte\tqteFact\trayon\tfamille\tsousFamille\tformat",
  "P001\tProduit 1\tC1\t10\t5\timg1.jpg\t2\t0\t0\t3\tRayon A\tFamille A\tSous A\t12",
  "",
  "P002\tProduit 2\tC2\t0\t7\t\t0\t0\t0\t0\tRayon B\tFamille B\tSous B\t24",
].join("\n");

const approText = [
  "MADARIS - APPRO STOCK 1",
  "Appro du 01/01/2026",
  "P001\tProduit 1\tC1\t10\t5\t2\timg1.jpg",
  "P002\tProduit 2\tC2\t0\t7\t\t",
].join("\n");

describe("parseProducts", () => {
  test("ignore les lignes d'en-tête et les lignes vides", () => {
    const products = parseProducts(consu0Text);

    expect(products).toHaveLength(2);
    expect(products[0].code).toBe("P001");
    expect(products[1].code).toBe("P002");
  });

  test("mappe les 14 colonnes de l'API 4D", () => {
    const [product] = parseProducts(consu0Text);

    expect(product).toStrictEqual({
      code: "P001",
      designation: "Produit 1",
      casier: "C1",
      Stk0: "10",
      Stk1: "5",
      url: "img1.jpg",
      qteAppro: "2",
      rupt: "0",
      retvte: "0",
      qteFact: "3",
      rayon: "Rayon A",
      famille: "Famille A",
      sousFamille: "Sous A",
      format: "12",
    });
  });

  test("remplace les colonnes manquantes par une chaîne vide", () => {
    const products = parseProducts(consu0Text);

    expect(products[1].url).toBe("");
  });

  test("renvoie un tableau vide pour une réponse vide", () => {
    expect(parseProducts("")).toStrictEqual([]);
  });
});

describe("parseProductTitle", () => {
  test("renvoie les deux premières lignes", () => {
    expect(parseProductTitle(consu0Text)).toStrictEqual([
      "MADARIS - LISTE DES PRODUITS",
      "Rayon: TOUS / Page: 1",
    ]);
  });
});

describe("parseApproArticles", () => {
  test("ignore les deux lignes d'en-tête", () => {
    const articles = parseApproArticles(approText);

    expect(articles).toHaveLength(2);
    expect(articles[0]).toStrictEqual({
      code: "P001",
      designation: "Produit 1",
      Casier: "C1",
      Stk0: "10",
      Stk1: "5",
      Appro: "2",
      url: "img1.jpg",
    });
  });

  test("remplace les colonnes manquantes par une chaîne vide", () => {
    const articles = parseApproArticles(approText);

    expect(articles[1].Appro).toBe("");
    expect(articles[1].url).toBe("");
  });
});

describe("parseApproTitle", () => {
  test("renvoie la deuxième ligne", () => {
    expect(parseApproTitle(approText)).toStrictEqual(["Appro du 01/01/2026"]);
  });
});

describe("parseSimpleList", () => {
  test("découpe sur les retours à la ligne et les tabulations", () => {
    expect(parseSimpleList("Rayon A\nRayon B\tRayon C\n\n")).toStrictEqual([
      "Rayon A",
      "Rayon B",
      "Rayon C",
    ]);
  });

  test("renvoie un tableau vide pour une réponse vide", () => {
    expect(parseSimpleList("")).toStrictEqual([]);
  });
});
