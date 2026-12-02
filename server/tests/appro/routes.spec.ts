import supertest from "supertest";

import app from "../../src/app";

import approRepository from "../../src/modules/appro/approRepository";
import reportRepository from "../../src/modules/report/reportRepository";

afterEach(() => {
  jest.restoreAllMocks();
});

describe("GET /Appro", () => {
  test("renvoie le titre et les articles", async () => {
    jest.spyOn(approRepository, "readArticles").mockResolvedValue({
      title: ["Appro du 01/01/2026"],
      articles: [
        {
          code: "P001",
          designation: "Produit 1",
          Casier: "C1",
          Stk0: "10",
          Stk1: "5",
          Appro: "2",
          url: "img1.jpg",
        },
      ],
    });

    const response = await supertest(app).get("/Appro");

    expect(response.status).toBe(200);
    expect(response.body.title).toStrictEqual(["Appro du 01/01/2026"]);
    expect(response.body.articles).toHaveLength(1);
  });

  test("transmet la recherche et la page au repository", async () => {
    const readArticles = jest
      .spyOn(approRepository, "readArticles")
      .mockResolvedValue({ title: [], articles: [] });

    await supertest(app).get("/Appro/Code=P001").query({ page: "3" });

    expect(readArticles).toHaveBeenCalledWith({
      search: "Code=P001",
      page: "3",
    });
  });

  test("répond 500 si le serveur 4D est injoignable", async () => {
    jest
      .spyOn(approRepository, "readArticles")
      .mockRejectedValue(new Error("Backend API error"));

    const response = await supertest(app).get("/Appro");

    expect(response.status).toBe(500);
  });
});

describe("POST /Appro/save-report", () => {
  test("enregistre un rapport", async () => {
    const create = jest.spyOn(reportRepository, "create").mockResolvedValue({
      fileName: "DdeStk0.txt",
      filePath: "/tmp/Rapports/DdeStk0.txt",
    });

    const response = await supertest(app)
      .post("/Appro/save-report")
      .send({ fileName: "DdeStk0", content: "DdeStk0:John/P001;4" });

    expect(response.status).toBe(200);
    expect(create).toHaveBeenCalledWith("DdeStk0", "DdeStk0:John/P001;4");
    expect(response.body.message).toContain("DdeStk0.txt");
  });

  test("répond 400 si le corps est incomplet", async () => {
    const response = await supertest(app)
      .post("/Appro/save-report")
      .send({ fileName: "DdeStk0" });

    expect(response.status).toBe(400);
    expect(response.body).toStrictEqual({
      message: "fileName and content are required.",
    });
  });
});
