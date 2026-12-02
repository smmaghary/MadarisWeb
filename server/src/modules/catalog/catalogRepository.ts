import fourDClient from "../../lib/fourDClient";
import {
  parseProductTitle,
  parseProducts,
  parseSimpleList,
} from "../../lib/parseTabText";

import type { ProductsResponse } from "../../types";

// Accès aux données du catalogue (API 4D `consu0`).
// Port de `src/routes/consu0Route.mjs` du v4.2 : la construction d'URL et le
// parsing restent strictement identiques, seul le rendu HTML disparaît.

type ProductSearch = {
  searchType?: string;
  searchValue?: string;
  filter?: string;
  page?: string;
};

class CatalogRepository {
  // `Rayon=a`, `Rayon=a/Famille=b`, `Rayon=a/Famille=b/SousFamille=c`
  private buildFromSearchType(searchType: string, searchValue: string): string {
    switch (searchType) {
      case "Rayon": {
        return `Rayon=${encodeURIComponent(searchValue)}`;
      }
      case "Famille": {
        const [rayon, famille] = searchValue.split("|");

        return [
          `Rayon=${encodeURIComponent(rayon ?? "")}`,
          `Famille=${encodeURIComponent(famille ?? "")}`,
        ].join("/");
      }
      case "SousFamille": {
        const [rayon, famille, sousFamille] = searchValue.split("|");

        return [
          `Rayon=${encodeURIComponent(rayon ?? "")}`,
          `Famille=${encodeURIComponent(famille ?? "")}`,
          `SousFamille=${encodeURIComponent(sousFamille ?? "")}`,
        ].join("/");
      }
      default: {
        return `${searchType}=${encodeURIComponent(searchValue)}`;
      }
    }
  }

  // Deux sources possibles, comme en v4.2 : les paramètres `searchType`/`searchValue`
  // ou le segment de chemin `/consu0/:filter` (ex. `/consu0/Rayon=ABC`).
  private buildSearchPath({
    searchType,
    searchValue,
    filter,
  }: ProductSearch): string {
    if (searchType && searchValue) {
      return this.buildFromSearchType(searchType, searchValue);
    }

    if (filter) {
      const [type, value] = filter.split("=");

      if (type === "Rayon" || type === "Famille" || type === "SousFamille") {
        return this.buildFromSearchType(type, value ?? "");
      }

      return encodeURIComponent(filter);
    }

    return "";
  }

  async readProducts(search: ProductSearch): Promise<ProductsResponse> {
    const page = search.page ?? "1";
    const searchPath = this.buildSearchPath(search);

    const path = searchPath
      ? `consu0/${searchPath}/${encodeURIComponent(page)}`
      : `consu0/${encodeURIComponent(page)}`;

    const textData = await fourDClient.readText(path);

    return {
      title: parseProductTitle(textData),
      products: parseProducts(textData),
    };
  }

  async readRayons(): Promise<string[]> {
    return parseSimpleList(await fourDClient.readText("listeRayons"));
  }

  async readFamilles(rayon: string): Promise<string[]> {
    const textData = await fourDClient.readText(
      `Familles?rayon=${encodeURIComponent(rayon)}`,
    );

    return parseSimpleList(textData);
  }

  async readSousFamilles(rayon: string, famille: string): Promise<string[]> {
    const textData = await fourDClient.readText(
      `sous-familles?rayon=${encodeURIComponent(rayon)}&famille=${encodeURIComponent(famille)}`,
    );

    return parseSimpleList(textData);
  }
}

export default new CatalogRepository();
export type { ProductSearch };
