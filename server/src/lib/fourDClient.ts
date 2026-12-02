import { BACKEND_URL, BASE_4D_URL } from "./config";

// Accès réseau à l'API 4D (4DCGI). Équivalent des `fetch(...)` dispersés dans
// `src/index.mjs` et `src/routes/*.mjs` du v4.2, centralisés ici.

type FourDResponse = {
  status: number;
  body: string;
};

class FourDClient {
  // Lecture brute : renvoie le statut ET le texte, pour les routes qui relaient tels quels
  async request(url: string): Promise<FourDResponse> {
    const response = await fetch(url);

    return { status: response.status, body: await response.text() };
  }

  // Lecture d'une ressource 4D sous BASE_4D_URL (`consu0`, `listeRayons`, ...)
  async readText(path: string): Promise<string> {
    const url = `${BASE_4D_URL}/${path}`;

    const { status, body } = await this.request(url);

    if (status < 200 || status >= 300) {
      throw new Error(`Backend API responded with status: ${status}`);
    }

    return body;
  }

  // Lecture d'une ressource 4D à la racine du serveur 4D (`/4DCGI/rapport=...`, ...)
  async readFromBackend(path: string): Promise<FourDResponse> {
    return this.request(`${BACKEND_URL}${path}`);
  }
}

export default new FourDClient();
export type { FourDResponse };
