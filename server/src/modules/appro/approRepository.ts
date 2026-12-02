import fourDClient from "../../lib/fourDClient";
import { parseApproArticles, parseApproTitle } from "../../lib/parseTabText";

import type { ApproResponse } from "../../types";

// Accès aux données de la vue Appro (`/Appro` de l'API 4D).
// Port de `src/routes/stock1Route.mjs` du v4.2 (partie lecture).

type ApproSearch = {
  search?: string;
  page?: string;
};

class ApproRepository {
  async readArticles({ search, page }: ApproSearch): Promise<ApproResponse> {
    const currentPage = page ?? "1";

    // `/Appro/SearchType=SearchValue/Page` ou `/Appro/Page`
    const path = search
      ? `Appro/${encodeURIComponent(search)}/${encodeURIComponent(currentPage)}`
      : `Appro/${encodeURIComponent(currentPage)}`;

    const textData = await fourDClient.readText(path);

    return {
      title: parseApproTitle(textData),
      articles: parseApproArticles(textData),
    };
  }
}

export default new ApproRepository();
export type { ApproSearch };
