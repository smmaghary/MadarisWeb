import fourDClient from "../../lib/fourDClient";

import type { FourDResponse } from "../../lib/fourDClient";

// Relais « tel quel » vers l'API 4D historique.
// Port des routes définies directement dans `src/index.mjs` du v4.2
// (/rapport, /synthese, /depots, /ListeLibre) : mêmes échappements, mêmes URL.

class LegacyRepository {
  async readReport(data: string): Promise<FourDResponse> {
    const encodedData = data.replace(/#/g, "%23").replace(/&/g, "%26");

    return fourDClient.readFromBackend(`/4DCGI/rapport=${encodedData}`);
  }

  async readSynthese(data: string): Promise<FourDResponse> {
    const encodedData = data.replace(/#/g, "%23");

    return fourDClient.readFromBackend(`/4DCGI/synthese=${encodedData}`);
  }

  async readDepots(): Promise<FourDResponse> {
    return fourDClient.readFromBackend("/4DCGI/depots");
  }

  async readListeLibre(data: string): Promise<FourDResponse> {
    return fourDClient.readFromBackend(`/4DCGI/ListeLibre=${data}`);
  }
}

export default new LegacyRepository();
