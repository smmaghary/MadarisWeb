import supertest from "supertest";

import app from "../../src/app";

import catalogRepository from "../../src/modules/catalog/catalogRepository";

import type { Product } from "../../src/types";

const product: Product = {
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
};

afterEach(() => {
  jest.restoreAllMocks();
});

describe("GET /consu0", () => {
  test("renvoie le titre et les produits", async () => {
    jest.spyOn(catalogRepository, "readProducts").mockResolvedValue({
      title: ["MADARIS", "Page: 1"],
      products: [product],
    });

    const response = await supertest(app).get("/consu0");

    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual({
      title: ["MADARIS", "Page: 1"],
      products: [product],
    });
  });

  test("transmet les critères de recherche et la page au repository", async () => {
    const readProducts = jest
      .spyOn(catalogRepository, "readProducts")
      .mockResolvedValue({ title: [], products: [] });

    await supertest(app)
      .get("/consu0")
      .query({ searchType: "Rayon", searchValue: "Rayon A", page: "2" });

    expect(readProducts).toHaveBeenCalledWith({
      searchType: "Rayon",
      searchValue: "Rayon A",
      filter: undefined,
      page: "2",
    });
  });

  test("transmet le segment de chemin /consu0/:filter", async () => {
    const readProducts = jest
      .spyOn(catalogRepository, "readProducts")
      .mockResolvedValue({ title: [], products: [] });

    await supertest(app).get("/consu0/Rayon=Rayon%20A");

    expect(readProducts).toHaveBeenCalledWith({
      searchType: undefined,
      searchValue: undefined,
      filter: "Rayon=Rayon A",
      page: undefined,
    });
  });

  test("répond 500 si le serveur 4D est injoignable", async () => {
    jest
      .spyOn(catalogRepository, "readProducts")
      .mockRejectedValue(new Error("Backend API responded with status: 500"));

    const response = await supertest(app).get("/consu0");

    expect(response.status).toBe(500);
  });
});

describe("GET /consu0/api/listeRayons", () => {
  test("renvoie la liste des rayons", async () => {
    jest
      .spyOn(catalogRepository, "readRayons")
      .mockResolvedValue(["Rayon A", "Rayon B"]);

    const response = await supertest(app).get("/consu0/api/listeRayons");

    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(["Rayon A", "Rayon B"]);
  });
});

describe("GET /consu0/api/listeFamilles", () => {
  test("renvoie les familles du rayon demandé", async () => {
    const readFamilles = jest
      .spyOn(catalogRepository, "readFamilles")
      .mockResolvedValue(["Famille A"]);

    const response = await supertest(app)
      .get("/consu0/api/listeFamilles")
      .query({ rayon: "Rayon A" });

    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(["Famille A"]);
    expect(readFamilles).toHaveBeenCalledWith("Rayon A");
  });

  test("répond 400 sans paramètre rayon", async () => {
    const response = await supertest(app).get("/consu0/api/listeFamilles");

    expect(response.status).toBe(400);
  });
});

describe("GET /consu0/api/listeSousFamilles", () => {
  test("renvoie les sous-familles demandées", async () => {
    jest
      .spyOn(catalogRepository, "readSousFamilles")
      .mockResolvedValue(["Sous A"]);

    const response = await supertest(app)
      .get("/consu0/api/listeSousFamilles")
      .query({ rayon: "Rayon A", famille: "Famille A" });

    expect(response.status).toBe(200);
    expect(response.body).toStrictEqual(["Sous A"]);
  });

  test("répond 400 sans rayon ni famille", async () => {
    const response = await supertest(app).get("/consu0/api/listeSousFamilles");

    expect(response.status).toBe(400);
  });
});
